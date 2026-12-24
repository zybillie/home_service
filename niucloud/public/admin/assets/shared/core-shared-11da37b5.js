var H = Object.defineProperty;
var K = (r, s, i) => s in r ? H(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i;
var z = (r, s, i) => (K(r, typeof s != "symbol" ? s + "" : s, i), i);
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import { shallowRef, watchEffect, readonly, unref, ref, version as version$2, watch, customRef, getCurrentScope, onScopeDispose, effectScope, provide, inject, isRef, computed, reactive, toRefs as toRefs$1, toRef, getCurrentInstance, onBeforeMount, nextTick, onBeforeUnmount, onMounted, onUnmounted, isReactive, onUpdated, markRaw, onBeforeUpdate, defineComponent, defineAsyncComponent, openBlock, createBlock, resolveDynamicComponent, resolveComponent, withCtx, createVNode, createElementBlock, Fragment, createElementVNode, normalizeClass, normalizeStyle, withModifiers, toDisplayString, renderList, createCommentVNode, pushScopeId, popScopeId, toRaw, resolveDirective, renderSlot, createTextVNode, withDirectives, onDeactivated } from "vue";
import axios$2 from "axios";
import { ElMessage, ElMessageBox } from "element-plus";
import { createI18n } from "vue-i18n";
import { defineStore } from "pinia";
import { useRoute } from "vue-router";
var isVue2 = !1, isVue3 = !0, Vue2 = void 0;
function install$1() {
}
function set$1(r, s, i) {
  return Array.isArray(r) ? (r.length = Math.max(r.length, s), r.splice(s, 1, i), i) : (r[s] = i, i);
}
function del(r, s) {
  if (Array.isArray(r)) {
    r.splice(s, 1);
    return;
  }
  delete r[s];
}
var __defProp$9$1 = Object.defineProperty, __defProps$6$1 = Object.defineProperties, __getOwnPropDescs$6$1 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$b$1 = Object.getOwnPropertySymbols, __hasOwnProp$b$1 = Object.prototype.hasOwnProperty, __propIsEnum$b$1 = Object.prototype.propertyIsEnumerable, __defNormalProp$9$1 = (r, s, i) => s in r ? __defProp$9$1(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$9$1 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$b$1.call(s, i) && __defNormalProp$9$1(r, i, s[i]);
  if (__getOwnPropSymbols$b$1)
    for (var i of __getOwnPropSymbols$b$1(s))
      __propIsEnum$b$1.call(s, i) && __defNormalProp$9$1(r, i, s[i]);
  return r;
}, __spreadProps$6$1 = (r, s) => __defProps$6$1(r, __getOwnPropDescs$6$1(s));
function computedEager(r, s) {
  var i;
  const a = shallowRef();
  return watchEffect(() => {
    a.value = r();
  }, __spreadProps$6$1(__spreadValues$9$1({}, s), {
    flush: (i = s == null ? void 0 : s.flush) != null ? i : "sync"
  })), readonly(a);
}
var _a;
const isClient = typeof window < "u", isDef = (r) => typeof r < "u", assert = (r, ...s) => {
  r || console.warn(...s);
}, toString = Object.prototype.toString, isBoolean = (r) => typeof r == "boolean", isFunction = (r) => typeof r == "function", isNumber = (r) => typeof r == "number", isString = (r) => typeof r == "string", isObject = (r) => toString.call(r) === "[object Object]", isWindow = (r) => typeof window < "u" && toString.call(r) === "[object Window]", now = () => Date.now(), timestamp = () => +Date.now(), clamp = (r, s, i) => Math.min(i, Math.max(s, r)), noop = () => {
}, rand = (r, s) => (r = Math.ceil(r), s = Math.floor(s), Math.floor(Math.random() * (s - r + 1)) + r), isIOS = isClient && ((_a = window == null ? void 0 : window.navigator) == null ? void 0 : _a.userAgent) && /iP(ad|hone|od)/.test(window.navigator.userAgent), hasOwn = (r, s) => Object.prototype.hasOwnProperty.call(r, s);
function resolveUnref(r) {
  return typeof r == "function" ? r() : unref(r);
}
function createFilterWrapper(r, s) {
  function i(...a) {
    return new Promise((c, u) => {
      Promise.resolve(r(() => s.apply(this, a), { fn: s, thisArg: this, args: a })).then(c).catch(u);
    });
  }
  return i;
}
const bypassFilter = (r) => r();
function debounceFilter(r, s = {}) {
  let i, a, c = noop;
  const u = (p) => {
    clearTimeout(p), c(), c = noop;
  };
  return (p) => {
    const d = resolveUnref(r), m = resolveUnref(s.maxWait);
    return i && u(i), d <= 0 || m !== void 0 && m <= 0 ? (a && (u(a), a = null), Promise.resolve(p())) : new Promise((v, f) => {
      c = s.rejectOnCancel ? f : v, m && !a && (a = setTimeout(() => {
        i && u(i), a = null, v(p());
      }, m)), i = setTimeout(() => {
        a && u(a), a = null, v(p());
      }, d);
    });
  };
}
function throttleFilter(r, s = !0, i = !0, a = !1) {
  let c = 0, u, l = !0, p = noop, d;
  const m = () => {
    u && (clearTimeout(u), u = void 0, p(), p = noop);
  };
  return (f) => {
    const h = resolveUnref(r), w = Date.now() - c, g = () => d = f();
    if (m(), h <= 0)
      return c = Date.now(), g();
    if (w > h && (i || !l))
      c = Date.now(), g();
    else if (s)
      return new Promise((_, y) => {
        p = a ? y : _, u = setTimeout(() => {
          c = Date.now(), l = !0, _(g()), m();
        }, h - w);
      });
    return !i && !u && (u = setTimeout(() => l = !0, h)), l = !1, d;
  };
}
function pausableFilter(r = bypassFilter) {
  const s = ref(!0);
  function i() {
    s.value = !1;
  }
  function a() {
    s.value = !0;
  }
  const c = (...u) => {
    s.value && r(...u);
  };
  return { isActive: readonly(s), pause: i, resume: a, eventFilter: c };
}
function __onlyVue3(r = "this function") {
  if (!isVue3)
    throw new Error(`[VueUse] ${r} is only works on Vue 3.`);
}
function __onlyVue27Plus(r = "this function") {
  if (!(isVue3 || version$2.startsWith("2.7.")))
    throw new Error(`[VueUse] ${r} is only works on Vue 2.7 or above.`);
}
const directiveHooks = {
  mounted: isVue3 ? "mounted" : "inserted",
  updated: isVue3 ? "updated" : "componentUpdated",
  unmounted: isVue3 ? "unmounted" : "unbind"
};
function promiseTimeout(r, s = !1, i = "Timeout") {
  return new Promise((a, c) => {
    setTimeout(s ? () => c(i) : a, r);
  });
}
function identity(r) {
  return r;
}
function createSingletonPromise(r) {
  let s;
  function i() {
    return s || (s = r()), s;
  }
  return i.reset = async () => {
    const a = s;
    s = void 0, a && await a;
  }, i;
}
function invoke(r) {
  return r();
}
function containsProp(r, ...s) {
  return s.some((i) => i in r);
}
function increaseWithUnit(r, s) {
  var i;
  if (typeof r == "number")
    return r + s;
  const a = ((i = r.match(/^-?[0-9]+\.?[0-9]*/)) == null ? void 0 : i[0]) || "", c = r.slice(a.length), u = parseFloat(a) + s;
  return Number.isNaN(u) ? r : u + c;
}
function objectPick(r, s, i = !1) {
  return s.reduce((a, c) => (c in r && (!i || r[c] !== void 0) && (a[c] = r[c]), a), {});
}
function computedWithControl(r, s) {
  let i, a, c;
  const u = ref(!0), l = () => {
    u.value = !0, c();
  };
  watch(r, l, { flush: "sync" });
  const p = isFunction(s) ? s : s.get, d = isFunction(s) ? void 0 : s.set, m = customRef((v, f) => (a = v, c = f, {
    get() {
      return u.value && (i = p(), u.value = !1), a(), i;
    },
    set(h) {
      d == null || d(h);
    }
  }));
  return Object.isExtensible(m) && (m.trigger = l), m;
}
function tryOnScopeDispose(r) {
  return getCurrentScope() ? (onScopeDispose(r), !0) : !1;
}
function createEventHook() {
  const r = [], s = (c) => {
    const u = r.indexOf(c);
    u !== -1 && r.splice(u, 1);
  };
  return {
    on: (c) => {
      r.push(c);
      const u = () => s(c);
      return tryOnScopeDispose(u), {
        off: u
      };
    },
    off: s,
    trigger: (c) => {
      r.forEach((u) => u(c));
    }
  };
}
function createGlobalState(r) {
  let s = !1, i;
  const a = effectScope(!0);
  return () => (s || (i = a.run(r), s = !0), i);
}
function createInjectionState(r) {
  const s = Symbol("InjectionState");
  return [(...c) => {
    const u = r(...c);
    return provide(s, u), u;
  }, () => inject(s)];
}
function createSharedComposable(r) {
  let s = 0, i, a;
  const c = () => {
    s -= 1, a && s <= 0 && (a.stop(), i = void 0, a = void 0);
  };
  return (...u) => (s += 1, i || (a = effectScope(!0), i = a.run(() => r(...u))), tryOnScopeDispose(c), i);
}
function extendRef(r, s, { enumerable: i = !1, unwrap: a = !0 } = {}) {
  __onlyVue27Plus();
  for (const [c, u] of Object.entries(s))
    c !== "value" && (isRef(u) && a ? Object.defineProperty(r, c, {
      get() {
        return u.value;
      },
      set(l) {
        u.value = l;
      },
      enumerable: i
    }) : Object.defineProperty(r, c, { value: u, enumerable: i }));
  return r;
}
function get(r, s) {
  return s == null ? unref(r) : unref(r)[s];
}
function isDefined(r) {
  return unref(r) != null;
}
var __defProp$8$1 = Object.defineProperty, __getOwnPropSymbols$a$1 = Object.getOwnPropertySymbols, __hasOwnProp$a$1 = Object.prototype.hasOwnProperty, __propIsEnum$a$1 = Object.prototype.propertyIsEnumerable, __defNormalProp$8$1 = (r, s, i) => s in r ? __defProp$8$1(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$8$1 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$a$1.call(s, i) && __defNormalProp$8$1(r, i, s[i]);
  if (__getOwnPropSymbols$a$1)
    for (var i of __getOwnPropSymbols$a$1(s))
      __propIsEnum$a$1.call(s, i) && __defNormalProp$8$1(r, i, s[i]);
  return r;
};
function makeDestructurable(r, s) {
  if (typeof Symbol < "u") {
    const i = __spreadValues$8$1({}, r);
    return Object.defineProperty(i, Symbol.iterator, {
      enumerable: !1,
      value() {
        let a = 0;
        return {
          next: () => ({
            value: s[a++],
            done: a > s.length
          })
        };
      }
    }), i;
  } else
    return Object.assign([...s], r);
}
function reactify(r, s) {
  const i = (s == null ? void 0 : s.computedGetter) === !1 ? unref : resolveUnref;
  return function(...a) {
    return computed(() => r.apply(this, a.map((c) => i(c))));
  };
}
function reactifyObject(r, s = {}) {
  let i = [], a;
  if (Array.isArray(s))
    i = s;
  else {
    a = s;
    const { includeOwnProperties: c = !0 } = s;
    i.push(...Object.keys(r)), c && i.push(...Object.getOwnPropertyNames(r));
  }
  return Object.fromEntries(i.map((c) => {
    const u = r[c];
    return [
      c,
      typeof u == "function" ? reactify(u.bind(r), a) : u
    ];
  }));
}
function toReactive(r) {
  if (!isRef(r))
    return reactive(r);
  const s = new Proxy({}, {
    get(i, a, c) {
      return unref(Reflect.get(r.value, a, c));
    },
    set(i, a, c) {
      return isRef(r.value[a]) && !isRef(c) ? r.value[a].value = c : r.value[a] = c, !0;
    },
    deleteProperty(i, a) {
      return Reflect.deleteProperty(r.value, a);
    },
    has(i, a) {
      return Reflect.has(r.value, a);
    },
    ownKeys() {
      return Object.keys(r.value);
    },
    getOwnPropertyDescriptor() {
      return {
        enumerable: !0,
        configurable: !0
      };
    }
  });
  return reactive(s);
}
function reactiveComputed(r) {
  return toReactive(computed(r));
}
function reactiveOmit(r, ...s) {
  const i = s.flat();
  return reactiveComputed(() => Object.fromEntries(Object.entries(toRefs$1(r)).filter((a) => !i.includes(a[0]))));
}
function reactivePick(r, ...s) {
  const i = s.flat();
  return reactive(Object.fromEntries(i.map((a) => [a, toRef(r, a)])));
}
function refAutoReset(r, s = 1e4) {
  return customRef((i, a) => {
    let c = r, u;
    const l = () => setTimeout(() => {
      c = r, a();
    }, resolveUnref(s));
    return tryOnScopeDispose(() => {
      clearTimeout(u);
    }), {
      get() {
        return i(), c;
      },
      set(p) {
        c = p, a(), clearTimeout(u), u = l();
      }
    };
  });
}
function useDebounceFn(r, s = 200, i = {}) {
  return createFilterWrapper(debounceFilter(s, i), r);
}
function refDebounced(r, s = 200, i = {}) {
  const a = ref(r.value), c = useDebounceFn(() => {
    a.value = r.value;
  }, s, i);
  return watch(r, () => c()), a;
}
function refDefault(r, s) {
  return computed({
    get() {
      var i;
      return (i = r.value) != null ? i : s;
    },
    set(i) {
      r.value = i;
    }
  });
}
function useThrottleFn(r, s = 200, i = !1, a = !0, c = !1) {
  return createFilterWrapper(throttleFilter(s, i, a, c), r);
}
function refThrottled(r, s = 200, i = !0, a = !0) {
  if (s <= 0)
    return r;
  const c = ref(r.value), u = useThrottleFn(() => {
    c.value = r.value;
  }, s, i, a);
  return watch(r, () => u()), c;
}
function refWithControl(r, s = {}) {
  let i = r, a, c;
  const u = customRef((h, w) => (a = h, c = w, {
    get() {
      return l();
    },
    set(g) {
      p(g);
    }
  }));
  function l(h = !0) {
    return h && a(), i;
  }
  function p(h, w = !0) {
    var g, _;
    if (h === i)
      return;
    const y = i;
    ((g = s.onBeforeChange) == null ? void 0 : g.call(s, h, y)) !== !1 && (i = h, (_ = s.onChanged) == null || _.call(s, h, y), w && c());
  }
  return extendRef(u, {
    get: l,
    set: p,
    untrackedGet: () => l(!1),
    silentSet: (h) => p(h, !1),
    peek: () => l(!1),
    lay: (h) => p(h, !1)
  }, { enumerable: !0 });
}
const controlledRef = refWithControl;
function resolveRef(r) {
  return typeof r == "function" ? computed(r) : ref(r);
}
function set(...r) {
  if (r.length === 2) {
    const [s, i] = r;
    s.value = i;
  }
  if (r.length === 3)
    if (isVue2)
      set$1(...r);
    else {
      const [s, i, a] = r;
      s[i] = a;
    }
}
function syncRef(r, s, i = {}) {
  var a, c;
  const {
    flush: u = "sync",
    deep: l = !1,
    immediate: p = !0,
    direction: d = "both",
    transform: m = {}
  } = i;
  let v, f;
  const h = (a = m.ltr) != null ? a : (g) => g, w = (c = m.rtl) != null ? c : (g) => g;
  return (d === "both" || d === "ltr") && (v = watch(r, (g) => s.value = h(g), { flush: u, deep: l, immediate: p })), (d === "both" || d === "rtl") && (f = watch(s, (g) => r.value = w(g), { flush: u, deep: l, immediate: p })), () => {
    v == null || v(), f == null || f();
  };
}
function syncRefs(r, s, i = {}) {
  const {
    flush: a = "sync",
    deep: c = !1,
    immediate: u = !0
  } = i;
  return Array.isArray(s) || (s = [s]), watch(r, (l) => s.forEach((p) => p.value = l), { flush: a, deep: c, immediate: u });
}
var __defProp$7$1 = Object.defineProperty, __defProps$5$1 = Object.defineProperties, __getOwnPropDescs$5$1 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$9$1 = Object.getOwnPropertySymbols, __hasOwnProp$9$1 = Object.prototype.hasOwnProperty, __propIsEnum$9$1 = Object.prototype.propertyIsEnumerable, __defNormalProp$7$1 = (r, s, i) => s in r ? __defProp$7$1(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$7$1 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$9$1.call(s, i) && __defNormalProp$7$1(r, i, s[i]);
  if (__getOwnPropSymbols$9$1)
    for (var i of __getOwnPropSymbols$9$1(s))
      __propIsEnum$9$1.call(s, i) && __defNormalProp$7$1(r, i, s[i]);
  return r;
}, __spreadProps$5$1 = (r, s) => __defProps$5$1(r, __getOwnPropDescs$5$1(s));
function toRefs(r) {
  if (!isRef(r))
    return toRefs$1(r);
  const s = Array.isArray(r.value) ? new Array(r.value.length) : {};
  for (const i in r.value)
    s[i] = customRef(() => ({
      get() {
        return r.value[i];
      },
      set(a) {
        if (Array.isArray(r.value)) {
          const c = [...r.value];
          c[i] = a, r.value = c;
        } else {
          const c = __spreadProps$5$1(__spreadValues$7$1({}, r.value), { [i]: a });
          Object.setPrototypeOf(c, r.value), r.value = c;
        }
      }
    }));
  return s;
}
function tryOnBeforeMount(r, s = !0) {
  getCurrentInstance() ? onBeforeMount(r) : s ? r() : nextTick(r);
}
function tryOnBeforeUnmount(r) {
  getCurrentInstance() && onBeforeUnmount(r);
}
function tryOnMounted(r, s = !0) {
  getCurrentInstance() ? onMounted(r) : s ? r() : nextTick(r);
}
function tryOnUnmounted(r) {
  getCurrentInstance() && onUnmounted(r);
}
function createUntil(r, s = !1) {
  function i(f, { flush: h = "sync", deep: w = !1, timeout: g, throwOnTimeout: _ } = {}) {
    let y = null;
    const S = [new Promise((P) => {
      y = watch(r, (E) => {
        f(E) !== s && (y == null || y(), P(E));
      }, {
        flush: h,
        deep: w,
        immediate: !0
      });
    })];
    return g != null && S.push(promiseTimeout(g, _).then(() => resolveUnref(r)).finally(() => y == null ? void 0 : y())), Promise.race(S);
  }
  function a(f, h) {
    if (!isRef(f))
      return i((E) => E === f, h);
    const { flush: w = "sync", deep: g = !1, timeout: _, throwOnTimeout: y } = h ?? {};
    let b = null;
    const P = [new Promise((E) => {
      b = watch([r, f], ([C, k]) => {
        s !== (C === k) && (b == null || b(), E(C));
      }, {
        flush: w,
        deep: g,
        immediate: !0
      });
    })];
    return _ != null && P.push(promiseTimeout(_, y).then(() => resolveUnref(r)).finally(() => (b == null || b(), resolveUnref(r)))), Promise.race(P);
  }
  function c(f) {
    return i((h) => Boolean(h), f);
  }
  function u(f) {
    return a(null, f);
  }
  function l(f) {
    return a(void 0, f);
  }
  function p(f) {
    return i(Number.isNaN, f);
  }
  function d(f, h) {
    return i((w) => {
      const g = Array.from(w);
      return g.includes(f) || g.includes(resolveUnref(f));
    }, h);
  }
  function m(f) {
    return v(1, f);
  }
  function v(f = 1, h) {
    let w = -1;
    return i(() => (w += 1, w >= f), h);
  }
  return Array.isArray(resolveUnref(r)) ? {
    toMatch: i,
    toContains: d,
    changed: m,
    changedTimes: v,
    get not() {
      return createUntil(r, !s);
    }
  } : {
    toMatch: i,
    toBe: a,
    toBeTruthy: c,
    toBeNull: u,
    toBeNaN: p,
    toBeUndefined: l,
    changed: m,
    changedTimes: v,
    get not() {
      return createUntil(r, !s);
    }
  };
}
function until(r) {
  return createUntil(r);
}
function useArrayEvery(r, s) {
  return computed(() => resolveUnref(r).every((i, a, c) => s(resolveUnref(i), a, c)));
}
function useArrayFilter(r, s) {
  return computed(() => resolveUnref(r).map((i) => resolveUnref(i)).filter(s));
}
function useArrayFind(r, s) {
  return computed(() => resolveUnref(resolveUnref(r).find((i, a, c) => s(resolveUnref(i), a, c))));
}
function useArrayFindIndex(r, s) {
  return computed(() => resolveUnref(r).findIndex((i, a, c) => s(resolveUnref(i), a, c)));
}
function useArrayJoin(r, s) {
  return computed(() => resolveUnref(r).map((i) => resolveUnref(i)).join(resolveUnref(s)));
}
function useArrayMap(r, s) {
  return computed(() => resolveUnref(r).map((i) => resolveUnref(i)).map(s));
}
function useArrayReduce(r, s, ...i) {
  const a = (c, u, l) => s(resolveUnref(c), resolveUnref(u), l);
  return computed(() => {
    const c = resolveUnref(r);
    return i.length ? c.reduce(a, resolveUnref(i[0])) : c.reduce(a);
  });
}
function useArraySome(r, s) {
  return computed(() => resolveUnref(r).some((i, a, c) => s(resolveUnref(i), a, c)));
}
function useArrayUnique(r) {
  return computed(() => [...new Set(resolveUnref(r).map((s) => resolveUnref(s)))]);
}
function useCounter(r = 0, s = {}) {
  const i = ref(r), {
    max: a = 1 / 0,
    min: c = -1 / 0
  } = s, u = (v = 1) => i.value = Math.min(a, i.value + v), l = (v = 1) => i.value = Math.max(c, i.value - v), p = () => i.value, d = (v) => i.value = Math.max(c, Math.min(a, v));
  return { count: i, inc: u, dec: l, get: p, set: d, reset: (v = r) => (r = v, d(v)) };
}
const REGEX_PARSE = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, REGEX_FORMAT = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a{1,2}|A{1,2}|m{1,2}|s{1,2}|Z{1,2}|SSS/g, defaultMeridiem = (r, s, i, a) => {
  let c = r < 12 ? "AM" : "PM";
  return a && (c = c.split("").reduce((u, l) => u += `${l}.`, "")), i ? c.toLowerCase() : c;
}, formatDate = (r, s, i = {}) => {
  var a;
  const c = r.getFullYear(), u = r.getMonth(), l = r.getDate(), p = r.getHours(), d = r.getMinutes(), m = r.getSeconds(), v = r.getMilliseconds(), f = r.getDay(), h = (a = i.customMeridiem) != null ? a : defaultMeridiem, w = {
    YY: () => String(c).slice(-2),
    YYYY: () => c,
    M: () => u + 1,
    MM: () => `${u + 1}`.padStart(2, "0"),
    MMM: () => r.toLocaleDateString(i.locales, { month: "short" }),
    MMMM: () => r.toLocaleDateString(i.locales, { month: "long" }),
    D: () => String(l),
    DD: () => `${l}`.padStart(2, "0"),
    H: () => String(p),
    HH: () => `${p}`.padStart(2, "0"),
    h: () => `${p % 12 || 12}`.padStart(1, "0"),
    hh: () => `${p % 12 || 12}`.padStart(2, "0"),
    m: () => String(d),
    mm: () => `${d}`.padStart(2, "0"),
    s: () => String(m),
    ss: () => `${m}`.padStart(2, "0"),
    SSS: () => `${v}`.padStart(3, "0"),
    d: () => f,
    dd: () => r.toLocaleDateString(i.locales, { weekday: "narrow" }),
    ddd: () => r.toLocaleDateString(i.locales, { weekday: "short" }),
    dddd: () => r.toLocaleDateString(i.locales, { weekday: "long" }),
    A: () => h(p, d),
    AA: () => h(p, d, !1, !0),
    a: () => h(p, d, !0),
    aa: () => h(p, d, !0, !0)
  };
  return s.replace(REGEX_FORMAT, (g, _) => _ || w[g]());
}, normalizeDate = (r) => {
  if (r === null)
    return new Date(NaN);
  if (r === void 0)
    return new Date();
  if (r instanceof Date)
    return new Date(r);
  if (typeof r == "string" && !/Z$/i.test(r)) {
    const s = r.match(REGEX_PARSE);
    if (s) {
      const i = s[2] - 1 || 0, a = (s[7] || "0").substring(0, 3);
      return new Date(s[1], i, s[3] || 1, s[4] || 0, s[5] || 0, s[6] || 0, a);
    }
  }
  return new Date(r);
};
function useDateFormat(r, s = "HH:mm:ss", i = {}) {
  return computed(() => formatDate(normalizeDate(resolveUnref(r)), resolveUnref(s), i));
}
function useIntervalFn(r, s = 1e3, i = {}) {
  const {
    immediate: a = !0,
    immediateCallback: c = !1
  } = i;
  let u = null;
  const l = ref(!1);
  function p() {
    u && (clearInterval(u), u = null);
  }
  function d() {
    l.value = !1, p();
  }
  function m() {
    const v = resolveUnref(s);
    v <= 0 || (l.value = !0, c && r(), p(), u = setInterval(r, v));
  }
  if (a && isClient && m(), isRef(s) || isFunction(s)) {
    const v = watch(s, () => {
      l.value && isClient && m();
    });
    tryOnScopeDispose(v);
  }
  return tryOnScopeDispose(d), {
    isActive: l,
    pause: d,
    resume: m
  };
}
var __defProp$6$1 = Object.defineProperty, __getOwnPropSymbols$8$1 = Object.getOwnPropertySymbols, __hasOwnProp$8$1 = Object.prototype.hasOwnProperty, __propIsEnum$8$1 = Object.prototype.propertyIsEnumerable, __defNormalProp$6$1 = (r, s, i) => s in r ? __defProp$6$1(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$6$1 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$8$1.call(s, i) && __defNormalProp$6$1(r, i, s[i]);
  if (__getOwnPropSymbols$8$1)
    for (var i of __getOwnPropSymbols$8$1(s))
      __propIsEnum$8$1.call(s, i) && __defNormalProp$6$1(r, i, s[i]);
  return r;
};
function useInterval(r = 1e3, s = {}) {
  const {
    controls: i = !1,
    immediate: a = !0,
    callback: c
  } = s, u = ref(0), l = () => u.value += 1, p = useIntervalFn(c ? () => {
    l(), c(u.value);
  } : l, r, { immediate: a });
  return i ? __spreadValues$6$1({
    counter: u
  }, p) : u;
}
function useLastChanged(r, s = {}) {
  var i;
  const a = ref((i = s.initialValue) != null ? i : null);
  return watch(r, () => a.value = timestamp(), s), a;
}
function useTimeoutFn(r, s, i = {}) {
  const {
    immediate: a = !0
  } = i, c = ref(!1);
  let u = null;
  function l() {
    u && (clearTimeout(u), u = null);
  }
  function p() {
    c.value = !1, l();
  }
  function d(...m) {
    l(), c.value = !0, u = setTimeout(() => {
      c.value = !1, u = null, r(...m);
    }, resolveUnref(s));
  }
  return a && (c.value = !0, isClient && d()), tryOnScopeDispose(p), {
    isPending: readonly(c),
    start: d,
    stop: p
  };
}
var __defProp$5$1 = Object.defineProperty, __getOwnPropSymbols$7$1 = Object.getOwnPropertySymbols, __hasOwnProp$7$1 = Object.prototype.hasOwnProperty, __propIsEnum$7$1 = Object.prototype.propertyIsEnumerable, __defNormalProp$5$1 = (r, s, i) => s in r ? __defProp$5$1(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$5$1 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$7$1.call(s, i) && __defNormalProp$5$1(r, i, s[i]);
  if (__getOwnPropSymbols$7$1)
    for (var i of __getOwnPropSymbols$7$1(s))
      __propIsEnum$7$1.call(s, i) && __defNormalProp$5$1(r, i, s[i]);
  return r;
};
function useTimeout(r = 1e3, s = {}) {
  const {
    controls: i = !1,
    callback: a
  } = s, c = useTimeoutFn(a ?? noop, r, s), u = computed(() => !c.isPending.value);
  return i ? __spreadValues$5$1({
    ready: u
  }, c) : u;
}
function useToNumber(r, s = {}) {
  const {
    method: i = "parseFloat",
    radix: a,
    nanToZero: c
  } = s;
  return computed(() => {
    let u = resolveUnref(r);
    return typeof u == "string" && (u = Number[i](u, a)), c && isNaN(u) && (u = 0), u;
  });
}
function useToString(r) {
  return computed(() => `${resolveUnref(r)}`);
}
function useToggle(r = !1, s = {}) {
  const {
    truthyValue: i = !0,
    falsyValue: a = !1
  } = s, c = isRef(r), u = ref(r);
  function l(p) {
    if (arguments.length)
      return u.value = p, u.value;
    {
      const d = resolveUnref(i);
      return u.value = u.value === d ? resolveUnref(a) : d, u.value;
    }
  }
  return c ? l : [u, l];
}
function watchArray(r, s, i) {
  let a = i != null && i.immediate ? [] : [
    ...r instanceof Function ? r() : Array.isArray(r) ? r : unref(r)
  ];
  return watch(r, (c, u, l) => {
    const p = new Array(a.length), d = [];
    for (const v of c) {
      let f = !1;
      for (let h = 0; h < a.length; h++)
        if (!p[h] && v === a[h]) {
          p[h] = !0, f = !0;
          break;
        }
      f || d.push(v);
    }
    const m = a.filter((v, f) => !p[f]);
    s(c, a, d, m, l), a = [...c];
  }, i);
}
var __getOwnPropSymbols$6$1 = Object.getOwnPropertySymbols, __hasOwnProp$6$1 = Object.prototype.hasOwnProperty, __propIsEnum$6$1 = Object.prototype.propertyIsEnumerable, __objRest$5 = (r, s) => {
  var i = {};
  for (var a in r)
    __hasOwnProp$6$1.call(r, a) && s.indexOf(a) < 0 && (i[a] = r[a]);
  if (r != null && __getOwnPropSymbols$6$1)
    for (var a of __getOwnPropSymbols$6$1(r))
      s.indexOf(a) < 0 && __propIsEnum$6$1.call(r, a) && (i[a] = r[a]);
  return i;
};
function watchWithFilter(r, s, i = {}) {
  const a = i, {
    eventFilter: c = bypassFilter
  } = a, u = __objRest$5(a, [
    "eventFilter"
  ]);
  return watch(r, createFilterWrapper(c, s), u);
}
var __getOwnPropSymbols$5$1 = Object.getOwnPropertySymbols, __hasOwnProp$5$1 = Object.prototype.hasOwnProperty, __propIsEnum$5$1 = Object.prototype.propertyIsEnumerable, __objRest$4 = (r, s) => {
  var i = {};
  for (var a in r)
    __hasOwnProp$5$1.call(r, a) && s.indexOf(a) < 0 && (i[a] = r[a]);
  if (r != null && __getOwnPropSymbols$5$1)
    for (var a of __getOwnPropSymbols$5$1(r))
      s.indexOf(a) < 0 && __propIsEnum$5$1.call(r, a) && (i[a] = r[a]);
  return i;
};
function watchAtMost(r, s, i) {
  const a = i, {
    count: c
  } = a, u = __objRest$4(a, [
    "count"
  ]), l = ref(0), p = watchWithFilter(r, (...d) => {
    l.value += 1, l.value >= resolveUnref(c) && nextTick(() => p()), s(...d);
  }, u);
  return { count: l, stop: p };
}
var __defProp$4$1 = Object.defineProperty, __defProps$4$1 = Object.defineProperties, __getOwnPropDescs$4$1 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$4$1 = Object.getOwnPropertySymbols, __hasOwnProp$4$1 = Object.prototype.hasOwnProperty, __propIsEnum$4$1 = Object.prototype.propertyIsEnumerable, __defNormalProp$4$1 = (r, s, i) => s in r ? __defProp$4$1(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$4$1 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$4$1.call(s, i) && __defNormalProp$4$1(r, i, s[i]);
  if (__getOwnPropSymbols$4$1)
    for (var i of __getOwnPropSymbols$4$1(s))
      __propIsEnum$4$1.call(s, i) && __defNormalProp$4$1(r, i, s[i]);
  return r;
}, __spreadProps$4$1 = (r, s) => __defProps$4$1(r, __getOwnPropDescs$4$1(s)), __objRest$3 = (r, s) => {
  var i = {};
  for (var a in r)
    __hasOwnProp$4$1.call(r, a) && s.indexOf(a) < 0 && (i[a] = r[a]);
  if (r != null && __getOwnPropSymbols$4$1)
    for (var a of __getOwnPropSymbols$4$1(r))
      s.indexOf(a) < 0 && __propIsEnum$4$1.call(r, a) && (i[a] = r[a]);
  return i;
};
function watchDebounced(r, s, i = {}) {
  const a = i, {
    debounce: c = 0,
    maxWait: u = void 0
  } = a, l = __objRest$3(a, [
    "debounce",
    "maxWait"
  ]);
  return watchWithFilter(r, s, __spreadProps$4$1(__spreadValues$4$1({}, l), {
    eventFilter: debounceFilter(c, { maxWait: u })
  }));
}
var __defProp$3$1 = Object.defineProperty, __defProps$3$1 = Object.defineProperties, __getOwnPropDescs$3$1 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$3$1 = Object.getOwnPropertySymbols, __hasOwnProp$3$1 = Object.prototype.hasOwnProperty, __propIsEnum$3$1 = Object.prototype.propertyIsEnumerable, __defNormalProp$3$1 = (r, s, i) => s in r ? __defProp$3$1(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$3$1 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$3$1.call(s, i) && __defNormalProp$3$1(r, i, s[i]);
  if (__getOwnPropSymbols$3$1)
    for (var i of __getOwnPropSymbols$3$1(s))
      __propIsEnum$3$1.call(s, i) && __defNormalProp$3$1(r, i, s[i]);
  return r;
}, __spreadProps$3$1 = (r, s) => __defProps$3$1(r, __getOwnPropDescs$3$1(s)), __objRest$2$1 = (r, s) => {
  var i = {};
  for (var a in r)
    __hasOwnProp$3$1.call(r, a) && s.indexOf(a) < 0 && (i[a] = r[a]);
  if (r != null && __getOwnPropSymbols$3$1)
    for (var a of __getOwnPropSymbols$3$1(r))
      s.indexOf(a) < 0 && __propIsEnum$3$1.call(r, a) && (i[a] = r[a]);
  return i;
};
function watchIgnorable(r, s, i = {}) {
  const a = i, {
    eventFilter: c = bypassFilter
  } = a, u = __objRest$2$1(a, [
    "eventFilter"
  ]), l = createFilterWrapper(c, s);
  let p, d, m;
  if (u.flush === "sync") {
    const v = ref(!1);
    d = () => {
    }, p = (f) => {
      v.value = !0, f(), v.value = !1;
    }, m = watch(r, (...f) => {
      v.value || l(...f);
    }, u);
  } else {
    const v = [], f = ref(0), h = ref(0);
    d = () => {
      f.value = h.value;
    }, v.push(watch(r, () => {
      h.value++;
    }, __spreadProps$3$1(__spreadValues$3$1({}, u), { flush: "sync" }))), p = (w) => {
      const g = h.value;
      w(), f.value += h.value - g;
    }, v.push(watch(r, (...w) => {
      const g = f.value > 0 && f.value === h.value;
      f.value = 0, h.value = 0, !g && l(...w);
    }, u)), m = () => {
      v.forEach((w) => w());
    };
  }
  return { stop: m, ignoreUpdates: p, ignorePrevAsyncUpdates: d };
}
function watchOnce(r, s, i) {
  const a = watch(r, (...c) => (nextTick(() => a()), s(...c)), i);
}
var __defProp$2$1 = Object.defineProperty, __defProps$2$1 = Object.defineProperties, __getOwnPropDescs$2$1 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$2$1 = Object.getOwnPropertySymbols, __hasOwnProp$2$1 = Object.prototype.hasOwnProperty, __propIsEnum$2$1 = Object.prototype.propertyIsEnumerable, __defNormalProp$2$1 = (r, s, i) => s in r ? __defProp$2$1(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$2$1 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$2$1.call(s, i) && __defNormalProp$2$1(r, i, s[i]);
  if (__getOwnPropSymbols$2$1)
    for (var i of __getOwnPropSymbols$2$1(s))
      __propIsEnum$2$1.call(s, i) && __defNormalProp$2$1(r, i, s[i]);
  return r;
}, __spreadProps$2$1 = (r, s) => __defProps$2$1(r, __getOwnPropDescs$2$1(s)), __objRest$1$1 = (r, s) => {
  var i = {};
  for (var a in r)
    __hasOwnProp$2$1.call(r, a) && s.indexOf(a) < 0 && (i[a] = r[a]);
  if (r != null && __getOwnPropSymbols$2$1)
    for (var a of __getOwnPropSymbols$2$1(r))
      s.indexOf(a) < 0 && __propIsEnum$2$1.call(r, a) && (i[a] = r[a]);
  return i;
};
function watchPausable(r, s, i = {}) {
  const a = i, {
    eventFilter: c
  } = a, u = __objRest$1$1(a, [
    "eventFilter"
  ]), { eventFilter: l, pause: p, resume: d, isActive: m } = pausableFilter(c);
  return { stop: watchWithFilter(r, s, __spreadProps$2$1(__spreadValues$2$1({}, u), {
    eventFilter: l
  })), pause: p, resume: d, isActive: m };
}
var __defProp$1$1 = Object.defineProperty, __defProps$1$1 = Object.defineProperties, __getOwnPropDescs$1$1 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$1$1 = Object.getOwnPropertySymbols, __hasOwnProp$1$1 = Object.prototype.hasOwnProperty, __propIsEnum$1$1 = Object.prototype.propertyIsEnumerable, __defNormalProp$1$1 = (r, s, i) => s in r ? __defProp$1$1(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$1$1 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$1$1.call(s, i) && __defNormalProp$1$1(r, i, s[i]);
  if (__getOwnPropSymbols$1$1)
    for (var i of __getOwnPropSymbols$1$1(s))
      __propIsEnum$1$1.call(s, i) && __defNormalProp$1$1(r, i, s[i]);
  return r;
}, __spreadProps$1$1 = (r, s) => __defProps$1$1(r, __getOwnPropDescs$1$1(s)), __objRest$6 = (r, s) => {
  var i = {};
  for (var a in r)
    __hasOwnProp$1$1.call(r, a) && s.indexOf(a) < 0 && (i[a] = r[a]);
  if (r != null && __getOwnPropSymbols$1$1)
    for (var a of __getOwnPropSymbols$1$1(r))
      s.indexOf(a) < 0 && __propIsEnum$1$1.call(r, a) && (i[a] = r[a]);
  return i;
};
function watchThrottled(r, s, i = {}) {
  const a = i, {
    throttle: c = 0,
    trailing: u = !0,
    leading: l = !0
  } = a, p = __objRest$6(a, [
    "throttle",
    "trailing",
    "leading"
  ]);
  return watchWithFilter(r, s, __spreadProps$1$1(__spreadValues$1$1({}, p), {
    eventFilter: throttleFilter(c, u, l)
  }));
}
var __defProp$n = Object.defineProperty, __defProps$a = Object.defineProperties, __getOwnPropDescs$a = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$p = Object.getOwnPropertySymbols, __hasOwnProp$p = Object.prototype.hasOwnProperty, __propIsEnum$p = Object.prototype.propertyIsEnumerable, __defNormalProp$n = (r, s, i) => s in r ? __defProp$n(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$n = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$p.call(s, i) && __defNormalProp$n(r, i, s[i]);
  if (__getOwnPropSymbols$p)
    for (var i of __getOwnPropSymbols$p(s))
      __propIsEnum$p.call(s, i) && __defNormalProp$n(r, i, s[i]);
  return r;
}, __spreadProps$a = (r, s) => __defProps$a(r, __getOwnPropDescs$a(s));
function watchTriggerable(r, s, i = {}) {
  let a;
  function c() {
    if (!a)
      return;
    const v = a;
    a = void 0, v();
  }
  function u(v) {
    a = v;
  }
  const l = (v, f) => (c(), s(v, f, u)), p = watchIgnorable(r, l, i), { ignoreUpdates: d } = p, m = () => {
    let v;
    return d(() => {
      v = l(getWatchSources(r), getOldValue(r));
    }), v;
  };
  return __spreadProps$a(__spreadValues$n({}, p), {
    trigger: m
  });
}
function getWatchSources(r) {
  return isReactive(r) ? r : Array.isArray(r) ? r.map((s) => getOneWatchSource(s)) : getOneWatchSource(r);
}
function getOneWatchSource(r) {
  return typeof r == "function" ? r() : unref(r);
}
function getOldValue(r) {
  return Array.isArray(r) ? r.map(() => {
  }) : void 0;
}
function whenever(r, s, i) {
  return watch(r, (a, c, u) => {
    a && s(a, c, u);
  }, i);
}
function computedAsync(r, s, i) {
  let a;
  isRef(i) ? a = {
    evaluating: i
  } : a = i || {};
  const {
    lazy: c = !1,
    evaluating: u = void 0,
    shallow: l = !1,
    onError: p = noop
  } = a, d = ref(!c), m = l ? shallowRef(s) : ref(s);
  let v = 0;
  return watchEffect(async (f) => {
    if (!d.value)
      return;
    v++;
    const h = v;
    let w = !1;
    u && Promise.resolve().then(() => {
      u.value = !0;
    });
    try {
      const g = await r((_) => {
        f(() => {
          u && (u.value = !1), w || _();
        });
      });
      h === v && (m.value = g);
    } catch (g) {
      p(g);
    } finally {
      u && h === v && (u.value = !1), w = !0;
    }
  }), c ? computed(() => (d.value = !0, m.value)) : m;
}
function computedInject(r, s, i, a) {
  let c = inject(r);
  return i && (c = inject(r, i)), a && (c = inject(r, i, a)), typeof s == "function" ? computed((u) => s(c, u)) : computed({
    get: (u) => s.get(c, u),
    set: s.set
  });
}
const createUnrefFn = (r) => function(...s) {
  return r.apply(this, s.map((i) => unref(i)));
};
function unrefElement(r) {
  var s;
  const i = resolveUnref(r);
  return (s = i == null ? void 0 : i.$el) != null ? s : i;
}
const defaultWindow = isClient ? window : void 0, defaultDocument = isClient ? window.document : void 0, defaultNavigator = isClient ? window.navigator : void 0, defaultLocation = isClient ? window.location : void 0;
function useEventListener(...r) {
  let s, i, a, c;
  if (isString(r[0]) || Array.isArray(r[0]) ? ([i, a, c] = r, s = defaultWindow) : [s, i, a, c] = r, !s)
    return noop;
  Array.isArray(i) || (i = [i]), Array.isArray(a) || (a = [a]);
  const u = [], l = () => {
    u.forEach((v) => v()), u.length = 0;
  }, p = (v, f, h) => (v.addEventListener(f, h, c), () => v.removeEventListener(f, h, c)), d = watch(() => unrefElement(s), (v) => {
    l(), v && u.push(...i.flatMap((f) => a.map((h) => p(v, f, h))));
  }, { immediate: !0, flush: "post" }), m = () => {
    d(), l();
  };
  return tryOnScopeDispose(m), m;
}
function onClickOutside(r, s, i = {}) {
  const { window: a = defaultWindow, ignore: c = [], capture: u = !0, detectIframe: l = !1 } = i;
  if (!a)
    return;
  let p = !0, d;
  const m = (w) => c.some((g) => {
    if (typeof g == "string")
      return Array.from(a.document.querySelectorAll(g)).some((_) => _ === w.target || w.composedPath().includes(_));
    {
      const _ = unrefElement(g);
      return _ && (w.target === _ || w.composedPath().includes(_));
    }
  }), v = (w) => {
    a.clearTimeout(d);
    const g = unrefElement(r);
    if (!(!g || g === w.target || w.composedPath().includes(g))) {
      if (w.detail === 0 && (p = !m(w)), !p) {
        p = !0;
        return;
      }
      s(w);
    }
  }, f = [
    useEventListener(a, "click", v, { passive: !0, capture: u }),
    useEventListener(a, "pointerdown", (w) => {
      const g = unrefElement(r);
      g && (p = !w.composedPath().includes(g) && !m(w));
    }, { passive: !0 }),
    useEventListener(a, "pointerup", (w) => {
      if (w.button === 0) {
        const g = w.composedPath();
        w.composedPath = () => g, d = a.setTimeout(() => v(w), 50);
      }
    }, { passive: !0 }),
    l && useEventListener(a, "blur", (w) => {
      var g;
      const _ = unrefElement(r);
      ((g = a.document.activeElement) == null ? void 0 : g.tagName) === "IFRAME" && !(_ != null && _.contains(a.document.activeElement)) && s(w);
    })
  ].filter(Boolean);
  return () => f.forEach((w) => w());
}
var __defProp$m = Object.defineProperty, __defProps$9 = Object.defineProperties, __getOwnPropDescs$9 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$o = Object.getOwnPropertySymbols, __hasOwnProp$o = Object.prototype.hasOwnProperty, __propIsEnum$o = Object.prototype.propertyIsEnumerable, __defNormalProp$m = (r, s, i) => s in r ? __defProp$m(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$m = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$o.call(s, i) && __defNormalProp$m(r, i, s[i]);
  if (__getOwnPropSymbols$o)
    for (var i of __getOwnPropSymbols$o(s))
      __propIsEnum$o.call(s, i) && __defNormalProp$m(r, i, s[i]);
  return r;
}, __spreadProps$9 = (r, s) => __defProps$9(r, __getOwnPropDescs$9(s));
const createKeyPredicate = (r) => typeof r == "function" ? r : typeof r == "string" ? (s) => s.key === r : Array.isArray(r) ? (s) => r.includes(s.key) : () => !0;
function onKeyStroke(...r) {
  let s, i, a = {};
  r.length === 3 ? (s = r[0], i = r[1], a = r[2]) : r.length === 2 ? typeof r[1] == "object" ? (s = !0, i = r[0], a = r[1]) : (s = r[0], i = r[1]) : (s = !0, i = r[0]);
  const { target: c = defaultWindow, eventName: u = "keydown", passive: l = !1 } = a, p = createKeyPredicate(s);
  return useEventListener(c, u, (m) => {
    p(m) && i(m);
  }, l);
}
function onKeyDown(r, s, i = {}) {
  return onKeyStroke(r, s, __spreadProps$9(__spreadValues$m({}, i), { eventName: "keydown" }));
}
function onKeyPressed(r, s, i = {}) {
  return onKeyStroke(r, s, __spreadProps$9(__spreadValues$m({}, i), { eventName: "keypress" }));
}
function onKeyUp(r, s, i = {}) {
  return onKeyStroke(r, s, __spreadProps$9(__spreadValues$m({}, i), { eventName: "keyup" }));
}
const DEFAULT_DELAY = 500;
function onLongPress(r, s, i) {
  var a, c;
  const u = computed(() => unrefElement(r));
  let l;
  function p() {
    l && (clearTimeout(l), l = void 0);
  }
  function d(v) {
    var f, h, w, g;
    (f = i == null ? void 0 : i.modifiers) != null && f.self && v.target !== u.value || (p(), (h = i == null ? void 0 : i.modifiers) != null && h.prevent && v.preventDefault(), (w = i == null ? void 0 : i.modifiers) != null && w.stop && v.stopPropagation(), l = setTimeout(() => s(v), (g = i == null ? void 0 : i.delay) != null ? g : DEFAULT_DELAY));
  }
  const m = {
    capture: (a = i == null ? void 0 : i.modifiers) == null ? void 0 : a.capture,
    once: (c = i == null ? void 0 : i.modifiers) == null ? void 0 : c.once
  };
  useEventListener(u, "pointerdown", d, m), useEventListener(u, "pointerup", p, m), useEventListener(u, "pointerleave", p, m);
}
const isFocusedElementEditable = () => {
  const { activeElement: r, body: s } = document;
  if (!r || r === s)
    return !1;
  switch (r.tagName) {
    case "INPUT":
    case "TEXTAREA":
      return !0;
  }
  return r.hasAttribute("contenteditable");
}, isTypedCharValid = ({
  keyCode: r,
  metaKey: s,
  ctrlKey: i,
  altKey: a
}) => s || i || a ? !1 : r >= 48 && r <= 57 || r >= 96 && r <= 105 || r >= 65 && r <= 90;
function onStartTyping(r, s = {}) {
  const { document: i = defaultDocument } = s;
  i && useEventListener(i, "keydown", (c) => {
    !isFocusedElementEditable() && isTypedCharValid(c) && r(c);
  }, { passive: !0 });
}
function templateRef(r, s = null) {
  const i = getCurrentInstance();
  let a = () => {
  };
  const c = customRef((u, l) => (a = l, {
    get() {
      var p, d;
      return u(), (d = (p = i == null ? void 0 : i.proxy) == null ? void 0 : p.$refs[r]) != null ? d : s;
    },
    set() {
    }
  }));
  return tryOnMounted(a), onUpdated(a), c;
}
function useActiveElement(r = {}) {
  var s;
  const { window: i = defaultWindow } = r, a = (s = r.document) != null ? s : i == null ? void 0 : i.document, c = computedWithControl(() => null, () => a == null ? void 0 : a.activeElement);
  return i && (useEventListener(i, "blur", (u) => {
    u.relatedTarget === null && c.trigger();
  }, !0), useEventListener(i, "focus", c.trigger, !0)), c;
}
function useAsyncQueue(r, s = {}) {
  const {
    interrupt: i = !0,
    onError: a = noop,
    onFinished: c = noop
  } = s, u = {
    pending: "pending",
    rejected: "rejected",
    fulfilled: "fulfilled"
  }, l = Array.from(new Array(r.length), () => ({ state: u.pending, data: null })), p = reactive(l), d = ref(-1);
  if (!r || r.length === 0)
    return c(), {
      activeIndex: d,
      result: p
    };
  function m(v, f) {
    d.value++, p[d.value].data = f, p[d.value].state = v;
  }
  return r.reduce((v, f) => v.then((h) => {
    var w;
    if (((w = p[d.value]) == null ? void 0 : w.state) === u.rejected && i) {
      c();
      return;
    }
    return f(h).then((g) => (m(u.fulfilled, g), d.value === r.length - 1 && c(), g));
  }).catch((h) => (m(u.rejected, h), a(), h)), Promise.resolve()), {
    activeIndex: d,
    result: p
  };
}
function useAsyncState(r, s, i) {
  const {
    immediate: a = !0,
    delay: c = 0,
    onError: u = noop,
    onSuccess: l = noop,
    resetOnExecute: p = !0,
    shallow: d = !0,
    throwError: m
  } = i ?? {}, v = d ? shallowRef(s) : ref(s), f = ref(!1), h = ref(!1), w = ref(void 0);
  async function g(_ = 0, ...y) {
    p && (v.value = s), w.value = void 0, f.value = !1, h.value = !0, _ > 0 && await promiseTimeout(_);
    const b = typeof r == "function" ? r(...y) : r;
    try {
      const S = await b;
      v.value = S, f.value = !0, l(S);
    } catch (S) {
      if (w.value = S, u(S), m)
        throw w;
    } finally {
      h.value = !1;
    }
    return v.value;
  }
  return a && g(c), {
    state: v,
    isReady: f,
    isLoading: h,
    error: w,
    execute: g
  };
}
const defaults$1 = {
  array: (r) => JSON.stringify(r),
  object: (r) => JSON.stringify(r),
  set: (r) => JSON.stringify(Array.from(r)),
  map: (r) => JSON.stringify(Object.fromEntries(r)),
  null: () => ""
};
function getDefaultSerialization(r) {
  return r ? r instanceof Map ? defaults$1.map : r instanceof Set ? defaults$1.set : Array.isArray(r) ? defaults$1.array : defaults$1.object : defaults$1.null;
}
function useBase64(r, s) {
  const i = ref(""), a = ref();
  function c() {
    if (isClient)
      return a.value = new Promise((u, l) => {
        try {
          const p = resolveUnref(r);
          if (p == null)
            u("");
          else if (typeof p == "string")
            u(blobToBase64(new Blob([p], { type: "text/plain" })));
          else if (p instanceof Blob)
            u(blobToBase64(p));
          else if (p instanceof ArrayBuffer)
            u(window.btoa(String.fromCharCode(...new Uint8Array(p))));
          else if (p instanceof HTMLCanvasElement)
            u(p.toDataURL(s == null ? void 0 : s.type, s == null ? void 0 : s.quality));
          else if (p instanceof HTMLImageElement) {
            const d = p.cloneNode(!1);
            d.crossOrigin = "Anonymous", imgLoaded(d).then(() => {
              const m = document.createElement("canvas"), v = m.getContext("2d");
              m.width = d.width, m.height = d.height, v.drawImage(d, 0, 0, m.width, m.height), u(m.toDataURL(s == null ? void 0 : s.type, s == null ? void 0 : s.quality));
            }).catch(l);
          } else if (typeof p == "object") {
            const m = ((s == null ? void 0 : s.serializer) || getDefaultSerialization(p))(p);
            return u(blobToBase64(new Blob([m], { type: "application/json" })));
          } else
            l(new Error("target is unsupported types"));
        } catch (p) {
          l(p);
        }
      }), a.value.then((u) => i.value = u), a.value;
  }
  return isRef(r) || isFunction(r) ? watch(r, c, { immediate: !0 }) : c(), {
    base64: i,
    promise: a,
    execute: c
  };
}
function imgLoaded(r) {
  return new Promise((s, i) => {
    r.complete ? s() : (r.onload = () => {
      s();
    }, r.onerror = i);
  });
}
function blobToBase64(r) {
  return new Promise((s, i) => {
    const a = new FileReader();
    a.onload = (c) => {
      s(c.target.result);
    }, a.onerror = i, a.readAsDataURL(r);
  });
}
function useSupported(r, s = !1) {
  const i = ref(), a = () => i.value = Boolean(r());
  return a(), tryOnMounted(a, s), i;
}
function useBattery({ navigator: r = defaultNavigator } = {}) {
  const s = ["chargingchange", "chargingtimechange", "dischargingtimechange", "levelchange"], i = useSupported(() => r && "getBattery" in r), a = ref(!1), c = ref(0), u = ref(0), l = ref(1);
  let p;
  function d() {
    a.value = this.charging, c.value = this.chargingTime || 0, u.value = this.dischargingTime || 0, l.value = this.level;
  }
  return i.value && r.getBattery().then((m) => {
    p = m, d.call(p);
    for (const v of s)
      useEventListener(p, v, d, { passive: !0 });
  }), {
    isSupported: i,
    charging: a,
    chargingTime: c,
    dischargingTime: u,
    level: l
  };
}
function useBluetooth(r) {
  let {
    acceptAllDevices: s = !1
  } = r || {};
  const {
    filters: i = void 0,
    optionalServices: a = void 0,
    navigator: c = defaultNavigator
  } = r || {}, u = useSupported(() => c && "bluetooth" in c), l = shallowRef(void 0), p = shallowRef(null);
  watch(l, () => {
    f();
  });
  async function d() {
    if (u.value) {
      p.value = null, i && i.length > 0 && (s = !1);
      try {
        l.value = await (c == null ? void 0 : c.bluetooth.requestDevice({
          acceptAllDevices: s,
          filters: i,
          optionalServices: a
        }));
      } catch (h) {
        p.value = h;
      }
    }
  }
  const m = ref(), v = computed(() => {
    var h;
    return ((h = m.value) == null ? void 0 : h.connected) || !1;
  });
  async function f() {
    if (p.value = null, l.value && l.value.gatt) {
      l.value.addEventListener("gattserverdisconnected", () => {
      });
      try {
        m.value = await l.value.gatt.connect();
      } catch (h) {
        p.value = h;
      }
    }
  }
  return tryOnMounted(() => {
    var h;
    l.value && ((h = l.value.gatt) == null || h.connect());
  }), tryOnScopeDispose(() => {
    var h;
    l.value && ((h = l.value.gatt) == null || h.disconnect());
  }), {
    isSupported: u,
    isConnected: v,
    device: l,
    requestDevice: d,
    server: m,
    error: p
  };
}
function useMediaQuery(r, s = {}) {
  const { window: i = defaultWindow } = s, a = useSupported(() => i && "matchMedia" in i && typeof i.matchMedia == "function");
  let c;
  const u = ref(!1), l = () => {
    c && ("removeEventListener" in c ? c.removeEventListener("change", p) : c.removeListener(p));
  }, p = () => {
    a.value && (l(), c = i.matchMedia(resolveRef(r).value), u.value = c.matches, "addEventListener" in c ? c.addEventListener("change", p) : c.addListener(p));
  };
  return watchEffect(p), tryOnScopeDispose(() => l()), u;
}
const breakpointsTailwind = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536
}, breakpointsBootstrapV5 = {
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1400
}, breakpointsVuetify = {
  xs: 600,
  sm: 960,
  md: 1264,
  lg: 1904
}, breakpointsAntDesign = {
  xs: 480,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1600
}, breakpointsQuasar = {
  xs: 600,
  sm: 1024,
  md: 1440,
  lg: 1920
}, breakpointsSematic = {
  mobileS: 320,
  mobileM: 375,
  mobileL: 425,
  tablet: 768,
  laptop: 1024,
  laptopL: 1440,
  desktop4K: 2560
}, breakpointsMasterCss = {
  "3xs": 360,
  "2xs": 480,
  xs: 600,
  sm: 768,
  md: 1024,
  lg: 1280,
  xl: 1440,
  "2xl": 1600,
  "3xl": 1920,
  "4xl": 2560
};
var __defProp$l = Object.defineProperty, __getOwnPropSymbols$n = Object.getOwnPropertySymbols, __hasOwnProp$n = Object.prototype.hasOwnProperty, __propIsEnum$n = Object.prototype.propertyIsEnumerable, __defNormalProp$l = (r, s, i) => s in r ? __defProp$l(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$l = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$n.call(s, i) && __defNormalProp$l(r, i, s[i]);
  if (__getOwnPropSymbols$n)
    for (var i of __getOwnPropSymbols$n(s))
      __propIsEnum$n.call(s, i) && __defNormalProp$l(r, i, s[i]);
  return r;
};
function useBreakpoints(r, s = {}) {
  function i(p, d) {
    let m = r[p];
    return d != null && (m = increaseWithUnit(m, d)), typeof m == "number" && (m = `${m}px`), m;
  }
  const { window: a = defaultWindow } = s;
  function c(p) {
    return a ? a.matchMedia(p).matches : !1;
  }
  const u = (p) => useMediaQuery(`(min-width: ${i(p)})`, s), l = Object.keys(r).reduce((p, d) => (Object.defineProperty(p, d, {
    get: () => u(d),
    enumerable: !0,
    configurable: !0
  }), p), {});
  return __spreadValues$l({
    greater(p) {
      return useMediaQuery(`(min-width: ${i(p, 0.1)})`, s);
    },
    greaterOrEqual: u,
    smaller(p) {
      return useMediaQuery(`(max-width: ${i(p, -0.1)})`, s);
    },
    smallerOrEqual(p) {
      return useMediaQuery(`(max-width: ${i(p)})`, s);
    },
    between(p, d) {
      return useMediaQuery(`(min-width: ${i(p)}) and (max-width: ${i(d, -0.1)})`, s);
    },
    isGreater(p) {
      return c(`(min-width: ${i(p, 0.1)})`);
    },
    isGreaterOrEqual(p) {
      return c(`(min-width: ${i(p)})`);
    },
    isSmaller(p) {
      return c(`(max-width: ${i(p, -0.1)})`);
    },
    isSmallerOrEqual(p) {
      return c(`(max-width: ${i(p)})`);
    },
    isInBetween(p, d) {
      return c(`(min-width: ${i(p)}) and (max-width: ${i(d, -0.1)})`);
    }
  }, l);
}
const useBroadcastChannel = (r) => {
  const {
    name: s,
    window: i = defaultWindow
  } = r, a = useSupported(() => i && "BroadcastChannel" in i), c = ref(!1), u = ref(), l = ref(), p = ref(null), d = (v) => {
    u.value && u.value.postMessage(v);
  }, m = () => {
    u.value && u.value.close(), c.value = !0;
  };
  return a.value && tryOnMounted(() => {
    p.value = null, u.value = new BroadcastChannel(s), u.value.addEventListener("message", (v) => {
      l.value = v.data;
    }, { passive: !0 }), u.value.addEventListener("messageerror", (v) => {
      p.value = v;
    }, { passive: !0 }), u.value.addEventListener("close", () => {
      c.value = !0;
    });
  }), tryOnScopeDispose(() => {
    m();
  }), {
    isSupported: a,
    channel: u,
    data: l,
    post: d,
    close: m,
    error: p,
    isClosed: c
  };
};
function useBrowserLocation({ window: r = defaultWindow } = {}) {
  const s = (a) => {
    const { state: c, length: u } = (r == null ? void 0 : r.history) || {}, { hash: l, host: p, hostname: d, href: m, origin: v, pathname: f, port: h, protocol: w, search: g } = (r == null ? void 0 : r.location) || {};
    return {
      trigger: a,
      state: c,
      length: u,
      hash: l,
      host: p,
      hostname: d,
      href: m,
      origin: v,
      pathname: f,
      port: h,
      protocol: w,
      search: g
    };
  }, i = ref(s("load"));
  return r && (useEventListener(r, "popstate", () => i.value = s("popstate"), { passive: !0 }), useEventListener(r, "hashchange", () => i.value = s("hashchange"), { passive: !0 })), i;
}
function useCached(r, s = (a, c) => a === c, i) {
  const a = ref(r.value);
  return watch(() => r.value, (c) => {
    s(c, a.value) || (a.value = c);
  }, i), a;
}
function useClipboard(r = {}) {
  const {
    navigator: s = defaultNavigator,
    read: i = !1,
    source: a,
    copiedDuring: c = 1500,
    legacy: u = !1
  } = r, l = ["copy", "cut"], p = useSupported(() => s && "clipboard" in s), d = computed(() => p.value || u), m = ref(""), v = ref(!1), f = useTimeoutFn(() => v.value = !1, c);
  function h() {
    p.value ? s.clipboard.readText().then((y) => {
      m.value = y;
    }) : m.value = _();
  }
  if (d.value && i)
    for (const y of l)
      useEventListener(y, h);
  async function w(y = resolveUnref(a)) {
    d.value && y != null && (p.value ? await s.clipboard.writeText(y) : g(y), m.value = y, v.value = !0, f.start());
  }
  function g(y) {
    const b = document.createElement("textarea");
    b.value = y ?? "", b.style.position = "absolute", b.style.opacity = "0", document.body.appendChild(b), b.select(), document.execCommand("copy"), b.remove();
  }
  function _() {
    var y, b, S;
    return (S = (b = (y = document == null ? void 0 : document.getSelection) == null ? void 0 : y.call(document)) == null ? void 0 : b.toString()) != null ? S : "";
  }
  return {
    isSupported: d,
    text: m,
    copied: v,
    copy: w
  };
}
var __defProp$k = Object.defineProperty, __defProps$8 = Object.defineProperties, __getOwnPropDescs$8 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$m = Object.getOwnPropertySymbols, __hasOwnProp$m = Object.prototype.hasOwnProperty, __propIsEnum$m = Object.prototype.propertyIsEnumerable, __defNormalProp$k = (r, s, i) => s in r ? __defProp$k(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$k = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$m.call(s, i) && __defNormalProp$k(r, i, s[i]);
  if (__getOwnPropSymbols$m)
    for (var i of __getOwnPropSymbols$m(s))
      __propIsEnum$m.call(s, i) && __defNormalProp$k(r, i, s[i]);
  return r;
}, __spreadProps$8 = (r, s) => __defProps$8(r, __getOwnPropDescs$8(s));
function cloneFnJSON(r) {
  return JSON.parse(JSON.stringify(r));
}
function useCloned(r, s = {}) {
  const i = ref({}), {
    manual: a,
    clone: c = cloneFnJSON,
    deep: u = !0,
    immediate: l = !0
  } = s;
  function p() {
    i.value = c(unref(r));
  }
  return !a && isRef(r) ? watch(r, p, __spreadProps$8(__spreadValues$k({}, s), {
    deep: u,
    immediate: l
  })) : p(), { cloned: i, sync: p };
}
const _global = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, globalKey = "__vueuse_ssr_handlers__";
_global[globalKey] = _global[globalKey] || {};
const handlers = _global[globalKey];
function getSSRHandler(r, s) {
  return handlers[r] || s;
}
function setSSRHandler(r, s) {
  handlers[r] = s;
}
function guessSerializerType(r) {
  return r == null ? "any" : r instanceof Set ? "set" : r instanceof Map ? "map" : r instanceof Date ? "date" : typeof r == "boolean" ? "boolean" : typeof r == "string" ? "string" : typeof r == "object" ? "object" : Number.isNaN(r) ? "any" : "number";
}
var __defProp$j = Object.defineProperty, __getOwnPropSymbols$l = Object.getOwnPropertySymbols, __hasOwnProp$l = Object.prototype.hasOwnProperty, __propIsEnum$l = Object.prototype.propertyIsEnumerable, __defNormalProp$j = (r, s, i) => s in r ? __defProp$j(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$j = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$l.call(s, i) && __defNormalProp$j(r, i, s[i]);
  if (__getOwnPropSymbols$l)
    for (var i of __getOwnPropSymbols$l(s))
      __propIsEnum$l.call(s, i) && __defNormalProp$j(r, i, s[i]);
  return r;
};
const StorageSerializers = {
  boolean: {
    read: (r) => r === "true",
    write: (r) => String(r)
  },
  object: {
    read: (r) => JSON.parse(r),
    write: (r) => JSON.stringify(r)
  },
  number: {
    read: (r) => Number.parseFloat(r),
    write: (r) => String(r)
  },
  any: {
    read: (r) => r,
    write: (r) => String(r)
  },
  string: {
    read: (r) => r,
    write: (r) => String(r)
  },
  map: {
    read: (r) => new Map(JSON.parse(r)),
    write: (r) => JSON.stringify(Array.from(r.entries()))
  },
  set: {
    read: (r) => new Set(JSON.parse(r)),
    write: (r) => JSON.stringify(Array.from(r))
  },
  date: {
    read: (r) => new Date(r),
    write: (r) => r.toISOString()
  }
};
function useStorage(r, s, i, a = {}) {
  var c;
  const {
    flush: u = "pre",
    deep: l = !0,
    listenToStorageChanges: p = !0,
    writeDefaults: d = !0,
    mergeDefaults: m = !1,
    shallow: v,
    window: f = defaultWindow,
    eventFilter: h,
    onError: w = ($) => {
      console.error($);
    }
  } = a, g = (v ? shallowRef : ref)(s);
  if (!i)
    try {
      i = getSSRHandler("getDefaultStorage", () => {
        var $;
        return ($ = defaultWindow) == null ? void 0 : $.localStorage;
      })();
    } catch ($) {
      w($);
    }
  if (!i)
    return g;
  const _ = resolveUnref(s), y = guessSerializerType(_), b = (c = a.serializer) != null ? c : StorageSerializers[y], { pause: S, resume: P } = watchPausable(g, () => E(g.value), { flush: u, deep: l, eventFilter: h });
  return f && p && useEventListener(f, "storage", k), k(), g;
  function E($) {
    try {
      if ($ == null)
        i.removeItem(r);
      else {
        const x = b.write($), T = i.getItem(r);
        T !== x && (i.setItem(r, x), f && (f == null || f.dispatchEvent(new StorageEvent("storage", {
          key: r,
          oldValue: T,
          newValue: x,
          storageArea: i
        }))));
      }
    } catch (x) {
      w(x);
    }
  }
  function C($) {
    const x = $ ? $.newValue : i.getItem(r);
    if (x == null)
      return d && _ !== null && i.setItem(r, b.write(_)), _;
    if (!$ && m) {
      const T = b.read(x);
      return isFunction(m) ? m(T, _) : y === "object" && !Array.isArray(T) ? __spreadValues$j(__spreadValues$j({}, _), T) : T;
    } else
      return typeof x != "string" ? x : b.read(x);
  }
  function k($) {
    if (!($ && $.storageArea !== i)) {
      if ($ && $.key == null) {
        g.value = _;
        return;
      }
      if (!($ && $.key !== r)) {
        S();
        try {
          g.value = C($);
        } catch (x) {
          w(x);
        } finally {
          $ ? nextTick(P) : P();
        }
      }
    }
  }
}
function usePreferredDark(r) {
  return useMediaQuery("(prefers-color-scheme: dark)", r);
}
var __defProp$i = Object.defineProperty, __getOwnPropSymbols$k = Object.getOwnPropertySymbols, __hasOwnProp$k = Object.prototype.hasOwnProperty, __propIsEnum$k = Object.prototype.propertyIsEnumerable, __defNormalProp$i = (r, s, i) => s in r ? __defProp$i(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$i = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$k.call(s, i) && __defNormalProp$i(r, i, s[i]);
  if (__getOwnPropSymbols$k)
    for (var i of __getOwnPropSymbols$k(s))
      __propIsEnum$k.call(s, i) && __defNormalProp$i(r, i, s[i]);
  return r;
};
function useColorMode(r = {}) {
  const {
    selector: s = "html",
    attribute: i = "class",
    initialValue: a = "auto",
    window: c = defaultWindow,
    storage: u,
    storageKey: l = "vueuse-color-scheme",
    listenToStorageChanges: p = !0,
    storageRef: d,
    emitAuto: m
  } = r, v = __spreadValues$i({
    auto: "",
    light: "light",
    dark: "dark"
  }, r.modes || {}), f = usePreferredDark({ window: c }), h = computed(() => f.value ? "dark" : "light"), w = d || (l == null ? ref(a) : useStorage(l, a, u, { window: c, listenToStorageChanges: p })), g = computed({
    get() {
      return w.value === "auto" && !m ? h.value : w.value;
    },
    set(S) {
      w.value = S;
    }
  }), _ = getSSRHandler("updateHTMLAttrs", (S, P, E) => {
    const C = c == null ? void 0 : c.document.querySelector(S);
    if (C)
      if (P === "class") {
        const k = E.split(/\s/g);
        Object.values(v).flatMap(($) => ($ || "").split(/\s/g)).filter(Boolean).forEach(($) => {
          k.includes($) ? C.classList.add($) : C.classList.remove($);
        });
      } else
        C.setAttribute(P, E);
  });
  function y(S) {
    var P;
    const E = S === "auto" ? h.value : S;
    _(s, i, (P = v[E]) != null ? P : E);
  }
  function b(S) {
    r.onChanged ? r.onChanged(S, y) : y(S);
  }
  return watch(g, b, { flush: "post", immediate: !0 }), m && watch(h, () => b(g.value), { flush: "post" }), tryOnMounted(() => b(g.value)), g;
}
function useConfirmDialog(r = ref(!1)) {
  const s = createEventHook(), i = createEventHook(), a = createEventHook();
  let c = noop;
  const u = (d) => (a.trigger(d), r.value = !0, new Promise((m) => {
    c = m;
  })), l = (d) => {
    r.value = !1, s.trigger(d), c({ data: d, isCanceled: !1 });
  }, p = (d) => {
    r.value = !1, i.trigger(d), c({ data: d, isCanceled: !0 });
  };
  return {
    isRevealed: computed(() => r.value),
    reveal: u,
    confirm: l,
    cancel: p,
    onReveal: a.on,
    onConfirm: s.on,
    onCancel: i.on
  };
}
function useCssVar(r, s, { window: i = defaultWindow, initialValue: a = "" } = {}) {
  const c = ref(a), u = computed(() => {
    var l;
    return unrefElement(s) || ((l = i == null ? void 0 : i.document) == null ? void 0 : l.documentElement);
  });
  return watch([u, () => resolveUnref(r)], ([l, p]) => {
    var d;
    if (l && i) {
      const m = (d = i.getComputedStyle(l).getPropertyValue(p)) == null ? void 0 : d.trim();
      c.value = m || a;
    }
  }, { immediate: !0 }), watch(c, (l) => {
    var p;
    (p = u.value) != null && p.style && u.value.style.setProperty(resolveUnref(r), l);
  }), c;
}
function useCurrentElement() {
  const r = getCurrentInstance(), s = computedWithControl(() => null, () => r.proxy.$el);
  return onUpdated(s.trigger), onMounted(s.trigger), s;
}
function useCycleList(r, s) {
  var i;
  const a = shallowRef((i = s == null ? void 0 : s.initialValue) != null ? i : r[0]), c = computed({
    get() {
      var m;
      let v = s != null && s.getIndexOf ? s.getIndexOf(a.value, r) : r.indexOf(a.value);
      return v < 0 && (v = (m = s == null ? void 0 : s.fallbackIndex) != null ? m : 0), v;
    },
    set(m) {
      u(m);
    }
  });
  function u(m) {
    const v = r.length, f = (m % v + v) % v, h = r[f];
    return a.value = h, h;
  }
  function l(m = 1) {
    return u(c.value + m);
  }
  function p(m = 1) {
    return l(m);
  }
  function d(m = 1) {
    return l(-m);
  }
  return {
    state: a,
    index: c,
    next: p,
    prev: d
  };
}
var __defProp$h = Object.defineProperty, __defProps$7 = Object.defineProperties, __getOwnPropDescs$7 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$j = Object.getOwnPropertySymbols, __hasOwnProp$j = Object.prototype.hasOwnProperty, __propIsEnum$j = Object.prototype.propertyIsEnumerable, __defNormalProp$h = (r, s, i) => s in r ? __defProp$h(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$h = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$j.call(s, i) && __defNormalProp$h(r, i, s[i]);
  if (__getOwnPropSymbols$j)
    for (var i of __getOwnPropSymbols$j(s))
      __propIsEnum$j.call(s, i) && __defNormalProp$h(r, i, s[i]);
  return r;
}, __spreadProps$7 = (r, s) => __defProps$7(r, __getOwnPropDescs$7(s));
function useDark(r = {}) {
  const {
    valueDark: s = "dark",
    valueLight: i = "",
    window: a = defaultWindow
  } = r, c = useColorMode(__spreadProps$7(__spreadValues$h({}, r), {
    onChanged: (p, d) => {
      var m;
      r.onChanged ? (m = r.onChanged) == null || m.call(r, p === "dark") : d(p);
    },
    modes: {
      dark: s,
      light: i
    }
  })), u = usePreferredDark({ window: a });
  return computed({
    get() {
      return c.value === "dark";
    },
    set(p) {
      p === u.value ? c.value = "auto" : c.value = p ? "dark" : "light";
    }
  });
}
const fnBypass = (r) => r, fnSetSource = (r, s) => r.value = s;
function defaultDump(r) {
  return r ? isFunction(r) ? r : cloneFnJSON : fnBypass;
}
function defaultParse(r) {
  return r ? isFunction(r) ? r : cloneFnJSON : fnBypass;
}
function useManualRefHistory(r, s = {}) {
  const {
    clone: i = !1,
    dump: a = defaultDump(i),
    parse: c = defaultParse(i),
    setSource: u = fnSetSource
  } = s;
  function l() {
    return markRaw({
      snapshot: a(r.value),
      timestamp: timestamp()
    });
  }
  const p = ref(l()), d = ref([]), m = ref([]), v = (P) => {
    u(r, c(P.snapshot)), p.value = P;
  }, f = () => {
    d.value.unshift(p.value), p.value = l(), s.capacity && d.value.length > s.capacity && d.value.splice(s.capacity, 1 / 0), m.value.length && m.value.splice(0, m.value.length);
  }, h = () => {
    d.value.splice(0, d.value.length), m.value.splice(0, m.value.length);
  }, w = () => {
    const P = d.value.shift();
    P && (m.value.unshift(p.value), v(P));
  }, g = () => {
    const P = m.value.shift();
    P && (d.value.unshift(p.value), v(P));
  }, _ = () => {
    v(p.value);
  }, y = computed(() => [p.value, ...d.value]), b = computed(() => d.value.length > 0), S = computed(() => m.value.length > 0);
  return {
    source: r,
    undoStack: d,
    redoStack: m,
    last: p,
    history: y,
    canUndo: b,
    canRedo: S,
    clear: h,
    commit: f,
    reset: _,
    undo: w,
    redo: g
  };
}
var __defProp$g = Object.defineProperty, __defProps$6 = Object.defineProperties, __getOwnPropDescs$6 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$i = Object.getOwnPropertySymbols, __hasOwnProp$i = Object.prototype.hasOwnProperty, __propIsEnum$i = Object.prototype.propertyIsEnumerable, __defNormalProp$g = (r, s, i) => s in r ? __defProp$g(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$g = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$i.call(s, i) && __defNormalProp$g(r, i, s[i]);
  if (__getOwnPropSymbols$i)
    for (var i of __getOwnPropSymbols$i(s))
      __propIsEnum$i.call(s, i) && __defNormalProp$g(r, i, s[i]);
  return r;
}, __spreadProps$6 = (r, s) => __defProps$6(r, __getOwnPropDescs$6(s));
function useRefHistory(r, s = {}) {
  const {
    deep: i = !1,
    flush: a = "pre",
    eventFilter: c
  } = s, {
    eventFilter: u,
    pause: l,
    resume: p,
    isActive: d
  } = pausableFilter(c), {
    ignoreUpdates: m,
    ignorePrevAsyncUpdates: v,
    stop: f
  } = watchIgnorable(r, y, { deep: i, flush: a, eventFilter: u });
  function h(E, C) {
    v(), m(() => {
      E.value = C;
    });
  }
  const w = useManualRefHistory(r, __spreadProps$6(__spreadValues$g({}, s), { clone: s.clone || i, setSource: h })), { clear: g, commit: _ } = w;
  function y() {
    v(), _();
  }
  function b(E) {
    p(), E && y();
  }
  function S(E) {
    let C = !1;
    const k = () => C = !0;
    m(() => {
      E(k);
    }), C || y();
  }
  function P() {
    f(), g();
  }
  return __spreadProps$6(__spreadValues$g({}, w), {
    isTracking: d,
    pause: l,
    resume: b,
    commit: y,
    batch: S,
    dispose: P
  });
}
var __defProp$f = Object.defineProperty, __defProps$5 = Object.defineProperties, __getOwnPropDescs$5 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$h = Object.getOwnPropertySymbols, __hasOwnProp$h = Object.prototype.hasOwnProperty, __propIsEnum$h = Object.prototype.propertyIsEnumerable, __defNormalProp$f = (r, s, i) => s in r ? __defProp$f(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$f = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$h.call(s, i) && __defNormalProp$f(r, i, s[i]);
  if (__getOwnPropSymbols$h)
    for (var i of __getOwnPropSymbols$h(s))
      __propIsEnum$h.call(s, i) && __defNormalProp$f(r, i, s[i]);
  return r;
}, __spreadProps$5 = (r, s) => __defProps$5(r, __getOwnPropDescs$5(s));
function useDebouncedRefHistory(r, s = {}) {
  const i = s.debounce ? debounceFilter(s.debounce) : void 0, a = useRefHistory(r, __spreadProps$5(__spreadValues$f({}, s), { eventFilter: i }));
  return __spreadValues$f({}, a);
}
function useDeviceMotion(r = {}) {
  const {
    window: s = defaultWindow,
    eventFilter: i = bypassFilter
  } = r, a = ref({ x: null, y: null, z: null }), c = ref({ alpha: null, beta: null, gamma: null }), u = ref(0), l = ref({
    x: null,
    y: null,
    z: null
  });
  if (s) {
    const p = createFilterWrapper(i, (d) => {
      a.value = d.acceleration, l.value = d.accelerationIncludingGravity, c.value = d.rotationRate, u.value = d.interval;
    });
    useEventListener(s, "devicemotion", p);
  }
  return {
    acceleration: a,
    accelerationIncludingGravity: l,
    rotationRate: c,
    interval: u
  };
}
function useDeviceOrientation(r = {}) {
  const { window: s = defaultWindow } = r, i = useSupported(() => s && "DeviceOrientationEvent" in s), a = ref(!1), c = ref(null), u = ref(null), l = ref(null);
  return s && i.value && useEventListener(s, "deviceorientation", (p) => {
    a.value = p.absolute, c.value = p.alpha, u.value = p.beta, l.value = p.gamma;
  }), {
    isSupported: i,
    isAbsolute: a,
    alpha: c,
    beta: u,
    gamma: l
  };
}
function useDevicePixelRatio({
  window: r = defaultWindow
} = {}) {
  if (!r)
    return {
      pixelRatio: ref(1)
    };
  const s = ref(1), i = [], a = () => {
    i.map((u) => u()), i.length = 0;
  }, c = () => {
    s.value = r.devicePixelRatio, a();
    const u = r.matchMedia(`(resolution: ${s.value}dppx)`);
    u.addEventListener("change", c, { once: !0 }), i.push(() => {
      u.removeEventListener("change", c);
    });
  };
  return c(), tryOnScopeDispose(a), { pixelRatio: s };
}
function usePermission(r, s = {}) {
  const {
    controls: i = !1,
    navigator: a = defaultNavigator
  } = s, c = useSupported(() => a && "permissions" in a);
  let u;
  const l = typeof r == "string" ? { name: r } : r, p = ref(), d = () => {
    u && (p.value = u.state);
  }, m = createSingletonPromise(async () => {
    if (c.value) {
      if (!u)
        try {
          u = await a.permissions.query(l), useEventListener(u, "change", d), d();
        } catch {
          p.value = "prompt";
        }
      return u;
    }
  });
  return m(), i ? {
    state: p,
    isSupported: c,
    query: m
  } : p;
}
function useDevicesList(r = {}) {
  const {
    navigator: s = defaultNavigator,
    requestPermissions: i = !1,
    constraints: a = { audio: !0, video: !0 },
    onUpdated: c
  } = r, u = ref([]), l = computed(() => u.value.filter((w) => w.kind === "videoinput")), p = computed(() => u.value.filter((w) => w.kind === "audioinput")), d = computed(() => u.value.filter((w) => w.kind === "audiooutput")), m = useSupported(() => s && s.mediaDevices && s.mediaDevices.enumerateDevices), v = ref(!1);
  async function f() {
    m.value && (u.value = await s.mediaDevices.enumerateDevices(), c == null || c(u.value));
  }
  async function h() {
    if (!m.value)
      return !1;
    if (v.value)
      return !0;
    const { state: w, query: g } = usePermission("camera", { controls: !0 });
    return await g(), w.value !== "granted" && ((await s.mediaDevices.getUserMedia(a)).getTracks().forEach((y) => y.stop()), f()), v.value = !0, v.value;
  }
  return m.value && (i && h(), useEventListener(s.mediaDevices, "devicechange", f), f()), {
    devices: u,
    ensurePermissions: h,
    permissionGranted: v,
    videoInputs: l,
    audioInputs: p,
    audioOutputs: d,
    isSupported: m
  };
}
function useDisplayMedia(r = {}) {
  var s;
  const i = ref((s = r.enabled) != null ? s : !1), a = r.video, c = r.audio, { navigator: u = defaultNavigator } = r, l = useSupported(() => {
    var w;
    return (w = u == null ? void 0 : u.mediaDevices) == null ? void 0 : w.getDisplayMedia;
  }), p = { audio: c, video: a }, d = shallowRef();
  async function m() {
    if (!(!l.value || d.value))
      return d.value = await u.mediaDevices.getDisplayMedia(p), d.value;
  }
  async function v() {
    var w;
    (w = d.value) == null || w.getTracks().forEach((g) => g.stop()), d.value = void 0;
  }
  function f() {
    v(), i.value = !1;
  }
  async function h() {
    return await m(), d.value && (i.value = !0), d.value;
  }
  return watch(i, (w) => {
    w ? m() : v();
  }, { immediate: !0 }), {
    isSupported: l,
    stream: d,
    start: h,
    stop: f,
    enabled: i
  };
}
function useDocumentVisibility({ document: r = defaultDocument } = {}) {
  if (!r)
    return ref("visible");
  const s = ref(r.visibilityState);
  return useEventListener(r, "visibilitychange", () => {
    s.value = r.visibilityState;
  }), s;
}
var __defProp$e = Object.defineProperty, __defProps$4 = Object.defineProperties, __getOwnPropDescs$4 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$g = Object.getOwnPropertySymbols, __hasOwnProp$g = Object.prototype.hasOwnProperty, __propIsEnum$g = Object.prototype.propertyIsEnumerable, __defNormalProp$e = (r, s, i) => s in r ? __defProp$e(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$e = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$g.call(s, i) && __defNormalProp$e(r, i, s[i]);
  if (__getOwnPropSymbols$g)
    for (var i of __getOwnPropSymbols$g(s))
      __propIsEnum$g.call(s, i) && __defNormalProp$e(r, i, s[i]);
  return r;
}, __spreadProps$4 = (r, s) => __defProps$4(r, __getOwnPropDescs$4(s));
function useDraggable(r, s = {}) {
  var i, a, c;
  const u = (i = s.draggingElement) != null ? i : defaultWindow, l = (a = s.handle) != null ? a : r, p = ref((c = resolveUnref(s.initialValue)) != null ? c : { x: 0, y: 0 }), d = ref(), m = (g) => s.pointerTypes ? s.pointerTypes.includes(g.pointerType) : !0, v = (g) => {
    resolveUnref(s.preventDefault) && g.preventDefault(), resolveUnref(s.stopPropagation) && g.stopPropagation();
  }, f = (g) => {
    var _;
    if (!m(g) || resolveUnref(s.exact) && g.target !== resolveUnref(r))
      return;
    const y = resolveUnref(r).getBoundingClientRect(), b = {
      x: g.clientX - y.left,
      y: g.clientY - y.top
    };
    ((_ = s.onStart) == null ? void 0 : _.call(s, b, g)) !== !1 && (d.value = b, v(g));
  }, h = (g) => {
    var _;
    m(g) && d.value && (p.value = {
      x: g.clientX - d.value.x,
      y: g.clientY - d.value.y
    }, (_ = s.onMove) == null || _.call(s, p.value, g), v(g));
  }, w = (g) => {
    var _;
    m(g) && d.value && (d.value = void 0, (_ = s.onEnd) == null || _.call(s, p.value, g), v(g));
  };
  return isClient && (useEventListener(l, "pointerdown", f, !0), useEventListener(u, "pointermove", h, !0), useEventListener(u, "pointerup", w, !0)), __spreadProps$4(__spreadValues$e({}, toRefs(p)), {
    position: p,
    isDragging: computed(() => !!d.value),
    style: computed(() => `left:${p.value.x}px;top:${p.value.y}px;`)
  });
}
function useDropZone(r, s) {
  const i = ref(!1);
  let a = 0;
  return isClient && (useEventListener(r, "dragenter", (c) => {
    c.preventDefault(), a += 1, i.value = !0;
  }), useEventListener(r, "dragover", (c) => {
    c.preventDefault();
  }), useEventListener(r, "dragleave", (c) => {
    c.preventDefault(), a -= 1, a === 0 && (i.value = !1);
  }), useEventListener(r, "drop", (c) => {
    var u, l;
    c.preventDefault(), a = 0, i.value = !1;
    const p = Array.from((l = (u = c.dataTransfer) == null ? void 0 : u.files) != null ? l : []);
    s == null || s(p.length === 0 ? null : p);
  })), {
    isOverDropZone: i
  };
}
var __getOwnPropSymbols$f = Object.getOwnPropertySymbols, __hasOwnProp$f = Object.prototype.hasOwnProperty, __propIsEnum$f = Object.prototype.propertyIsEnumerable, __objRest$2 = (r, s) => {
  var i = {};
  for (var a in r)
    __hasOwnProp$f.call(r, a) && s.indexOf(a) < 0 && (i[a] = r[a]);
  if (r != null && __getOwnPropSymbols$f)
    for (var a of __getOwnPropSymbols$f(r))
      s.indexOf(a) < 0 && __propIsEnum$f.call(r, a) && (i[a] = r[a]);
  return i;
};
function useResizeObserver(r, s, i = {}) {
  const a = i, { window: c = defaultWindow } = a, u = __objRest$2(a, ["window"]);
  let l;
  const p = useSupported(() => c && "ResizeObserver" in c), d = () => {
    l && (l.disconnect(), l = void 0);
  }, m = watch(() => unrefElement(r), (f) => {
    d(), p.value && c && f && (l = new ResizeObserver(s), l.observe(f, u));
  }, { immediate: !0, flush: "post" }), v = () => {
    d(), m();
  };
  return tryOnScopeDispose(v), {
    isSupported: p,
    stop: v
  };
}
function useElementBounding(r, s = {}) {
  const {
    reset: i = !0,
    windowResize: a = !0,
    windowScroll: c = !0,
    immediate: u = !0
  } = s, l = ref(0), p = ref(0), d = ref(0), m = ref(0), v = ref(0), f = ref(0), h = ref(0), w = ref(0);
  function g() {
    const _ = unrefElement(r);
    if (!_) {
      i && (l.value = 0, p.value = 0, d.value = 0, m.value = 0, v.value = 0, f.value = 0, h.value = 0, w.value = 0);
      return;
    }
    const y = _.getBoundingClientRect();
    l.value = y.height, p.value = y.bottom, d.value = y.left, m.value = y.right, v.value = y.top, f.value = y.width, h.value = y.x, w.value = y.y;
  }
  return useResizeObserver(r, g), watch(() => unrefElement(r), (_) => !_ && g()), c && useEventListener("scroll", g, { capture: !0, passive: !0 }), a && useEventListener("resize", g, { passive: !0 }), tryOnMounted(() => {
    u && g();
  }), {
    height: l,
    bottom: p,
    left: d,
    right: m,
    top: v,
    width: f,
    x: h,
    y: w,
    update: g
  };
}
function useRafFn(r, s = {}) {
  const {
    immediate: i = !0,
    window: a = defaultWindow
  } = s, c = ref(!1);
  let u = 0, l = null;
  function p(v) {
    if (!c.value || !a)
      return;
    const f = v - u;
    r({ delta: f, timestamp: v }), u = v, l = a.requestAnimationFrame(p);
  }
  function d() {
    !c.value && a && (c.value = !0, l = a.requestAnimationFrame(p));
  }
  function m() {
    c.value = !1, l != null && a && (a.cancelAnimationFrame(l), l = null);
  }
  return i && d(), tryOnScopeDispose(m), {
    isActive: readonly(c),
    pause: m,
    resume: d
  };
}
var __defProp$d = Object.defineProperty, __getOwnPropSymbols$e = Object.getOwnPropertySymbols, __hasOwnProp$e = Object.prototype.hasOwnProperty, __propIsEnum$e = Object.prototype.propertyIsEnumerable, __defNormalProp$d = (r, s, i) => s in r ? __defProp$d(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$d = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$e.call(s, i) && __defNormalProp$d(r, i, s[i]);
  if (__getOwnPropSymbols$e)
    for (var i of __getOwnPropSymbols$e(s))
      __propIsEnum$e.call(s, i) && __defNormalProp$d(r, i, s[i]);
  return r;
};
function useElementByPoint(r) {
  const s = ref(null), { x: i, y: a, document: c = defaultDocument } = r, u = useRafFn(() => {
    s.value = (c == null ? void 0 : c.elementFromPoint(resolveUnref(i), resolveUnref(a))) || null;
  });
  return __spreadValues$d({
    element: s
  }, u);
}
function useElementHover(r) {
  const s = ref(!1);
  return useEventListener(r, "mouseenter", () => s.value = !0), useEventListener(r, "mouseleave", () => s.value = !1), s;
}
function useElementSize(r, s = { width: 0, height: 0 }, i = {}) {
  const { window: a = defaultWindow, box: c = "content-box" } = i, u = computed(() => {
    var d, m;
    return (m = (d = unrefElement(r)) == null ? void 0 : d.namespaceURI) == null ? void 0 : m.includes("svg");
  }), l = ref(s.width), p = ref(s.height);
  return useResizeObserver(r, ([d]) => {
    const m = c === "border-box" ? d.borderBoxSize : c === "content-box" ? d.contentBoxSize : d.devicePixelContentBoxSize;
    if (a && u.value) {
      const v = unrefElement(r);
      if (v) {
        const f = a.getComputedStyle(v);
        l.value = parseFloat(f.width), p.value = parseFloat(f.height);
      }
    } else if (m) {
      const v = Array.isArray(m) ? m : [m];
      l.value = v.reduce((f, { inlineSize: h }) => f + h, 0), p.value = v.reduce((f, { blockSize: h }) => f + h, 0);
    } else
      l.value = d.contentRect.width, p.value = d.contentRect.height;
  }, i), watch(() => unrefElement(r), (d) => {
    l.value = d ? s.width : 0, p.value = d ? s.height : 0;
  }), {
    width: l,
    height: p
  };
}
function useElementVisibility(r, { window: s = defaultWindow, scrollTarget: i } = {}) {
  const a = ref(!1), c = () => {
    if (!s)
      return;
    const u = s.document, l = unrefElement(r);
    if (!l)
      a.value = !1;
    else {
      const p = l.getBoundingClientRect();
      a.value = p.top <= (s.innerHeight || u.documentElement.clientHeight) && p.left <= (s.innerWidth || u.documentElement.clientWidth) && p.bottom >= 0 && p.right >= 0;
    }
  };
  return watch(() => unrefElement(r), () => c(), { immediate: !0, flush: "post" }), s && useEventListener(i || s, "scroll", c, {
    capture: !1,
    passive: !0
  }), a;
}
const events = /* @__PURE__ */ new Map();
function useEventBus(r) {
  const s = getCurrentScope();
  function i(p) {
    var d;
    const m = events.get(r) || [];
    m.push(p), events.set(r, m);
    const v = () => c(p);
    return (d = s == null ? void 0 : s.cleanups) == null || d.push(v), v;
  }
  function a(p) {
    function d(...m) {
      c(d), p(...m);
    }
    return i(d);
  }
  function c(p) {
    const d = events.get(r);
    if (!d)
      return;
    const m = d.indexOf(p);
    m > -1 && d.splice(m, 1), d.length || events.delete(r);
  }
  function u() {
    events.delete(r);
  }
  function l(p, d) {
    var m;
    (m = events.get(r)) == null || m.forEach((v) => v(p, d));
  }
  return { on: i, once: a, off: c, emit: l, reset: u };
}
function useEventSource(r, s = [], i = {}) {
  const a = ref(null), c = ref(null), u = ref("CONNECTING"), l = ref(null), p = ref(null), {
    withCredentials: d = !1
  } = i, m = () => {
    l.value && (l.value.close(), l.value = null, u.value = "CLOSED");
  }, v = new EventSource(r, { withCredentials: d });
  l.value = v, v.onopen = () => {
    u.value = "OPEN", p.value = null;
  }, v.onerror = (f) => {
    u.value = "CLOSED", p.value = f;
  }, v.onmessage = (f) => {
    a.value = null, c.value = f.data;
  };
  for (const f of s)
    useEventListener(v, f, (h) => {
      a.value = f, c.value = h.data || null;
    });
  return tryOnScopeDispose(() => {
    m();
  }), {
    eventSource: l,
    event: a,
    data: c,
    status: u,
    error: p,
    close: m
  };
}
function useEyeDropper(r = {}) {
  const { initialValue: s = "" } = r, i = useSupported(() => typeof window < "u" && "EyeDropper" in window), a = ref(s);
  async function c(u) {
    if (!i.value)
      return;
    const p = await new window.EyeDropper().open(u);
    return a.value = p.sRGBHex, p;
  }
  return { isSupported: i, sRGBHex: a, open: c };
}
function useFavicon(r = null, s = {}) {
  const {
    baseUrl: i = "",
    rel: a = "icon",
    document: c = defaultDocument
  } = s, u = resolveRef(r), l = (p) => {
    c == null || c.head.querySelectorAll(`link[rel*="${a}"]`).forEach((d) => d.href = `${i}${p}`);
  };
  return watch(u, (p, d) => {
    isString(p) && p !== d && l(p);
  }, { immediate: !0 }), u;
}
var __defProp$c = Object.defineProperty, __defProps$3 = Object.defineProperties, __getOwnPropDescs$3 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$d = Object.getOwnPropertySymbols, __hasOwnProp$d = Object.prototype.hasOwnProperty, __propIsEnum$d = Object.prototype.propertyIsEnumerable, __defNormalProp$c = (r, s, i) => s in r ? __defProp$c(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$c = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$d.call(s, i) && __defNormalProp$c(r, i, s[i]);
  if (__getOwnPropSymbols$d)
    for (var i of __getOwnPropSymbols$d(s))
      __propIsEnum$d.call(s, i) && __defNormalProp$c(r, i, s[i]);
  return r;
}, __spreadProps$3 = (r, s) => __defProps$3(r, __getOwnPropDescs$3(s));
const payloadMapping = {
  json: "application/json",
  text: "text/plain"
};
function isFetchOptions(r) {
  return containsProp(r, "immediate", "refetch", "initialData", "timeout", "beforeFetch", "afterFetch", "onFetchError", "fetch");
}
function isAbsoluteURL(r) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(r);
}
function headersToObject(r) {
  return typeof Headers < "u" && r instanceof Headers ? Object.fromEntries([...r.entries()]) : r;
}
function combineCallbacks(r, ...s) {
  return r === "overwrite" ? async (i) => {
    const a = s[s.length - 1];
    return a !== void 0 && await a(i), i;
  } : async (i) => (await s.reduce((a, c) => a.then(async () => {
    c && (i = __spreadValues$c(__spreadValues$c({}, i), await c(i)));
  }), Promise.resolve()), i);
}
function createFetch(r = {}) {
  const s = r.combination || "chain", i = r.options || {}, a = r.fetchOptions || {};
  function c(u, ...l) {
    const p = computed(() => {
      const v = resolveUnref(r.baseUrl), f = resolveUnref(u);
      return v && !isAbsoluteURL(f) ? joinPaths(v, f) : f;
    });
    let d = i, m = a;
    return l.length > 0 && (isFetchOptions(l[0]) ? d = __spreadProps$3(__spreadValues$c(__spreadValues$c({}, d), l[0]), {
      beforeFetch: combineCallbacks(s, i.beforeFetch, l[0].beforeFetch),
      afterFetch: combineCallbacks(s, i.afterFetch, l[0].afterFetch),
      onFetchError: combineCallbacks(s, i.onFetchError, l[0].onFetchError)
    }) : m = __spreadProps$3(__spreadValues$c(__spreadValues$c({}, m), l[0]), {
      headers: __spreadValues$c(__spreadValues$c({}, headersToObject(m.headers) || {}), headersToObject(l[0].headers) || {})
    })), l.length > 1 && isFetchOptions(l[1]) && (d = __spreadProps$3(__spreadValues$c(__spreadValues$c({}, d), l[1]), {
      beforeFetch: combineCallbacks(s, i.beforeFetch, l[1].beforeFetch),
      afterFetch: combineCallbacks(s, i.afterFetch, l[1].afterFetch),
      onFetchError: combineCallbacks(s, i.onFetchError, l[1].onFetchError)
    })), useFetch(p, m, d);
  }
  return c;
}
function useFetch(r, ...s) {
  var i;
  const a = typeof AbortController == "function";
  let c = {}, u = { immediate: !0, refetch: !1, timeout: 0 };
  const l = {
    method: "GET",
    type: "text",
    payload: void 0
  };
  s.length > 0 && (isFetchOptions(s[0]) ? u = __spreadValues$c(__spreadValues$c({}, u), s[0]) : c = s[0]), s.length > 1 && isFetchOptions(s[1]) && (u = __spreadValues$c(__spreadValues$c({}, u), s[1]));
  const {
    fetch: p = (i = defaultWindow) == null ? void 0 : i.fetch,
    initialData: d,
    timeout: m
  } = u, v = createEventHook(), f = createEventHook(), h = createEventHook(), w = ref(!1), g = ref(!1), _ = ref(!1), y = ref(null), b = shallowRef(null), S = shallowRef(null), P = shallowRef(d), E = computed(() => a && g.value);
  let C, k;
  const $ = () => {
    a && C && C.abort();
  }, x = (A) => {
    g.value = A, w.value = !A;
  };
  m && (k = useTimeoutFn($, m, { immediate: !1 }));
  const T = async (A = !1) => {
    var L;
    x(!0), S.value = null, y.value = null, _.value = !1, C = void 0, a && (C = new AbortController(), C.signal.onabort = () => _.value = !0, c = __spreadProps$3(__spreadValues$c({}, c), {
      signal: C.signal
    }));
    const N = {
      method: l.method,
      headers: {}
    };
    if (l.payload) {
      const V = headersToObject(N.headers);
      l.payloadType && (V["Content-Type"] = (L = payloadMapping[l.payloadType]) != null ? L : l.payloadType);
      const G = resolveUnref(l.payload);
      N.body = l.payloadType === "json" ? JSON.stringify(G) : G;
    }
    let R = !1;
    const F = {
      url: resolveUnref(r),
      options: __spreadValues$c(__spreadValues$c({}, N), c),
      cancel: () => {
        R = !0;
      }
    };
    if (u.beforeFetch && Object.assign(F, await u.beforeFetch(F)), R || !p)
      return x(!1), Promise.resolve(null);
    let U = null;
    return k && k.start(), new Promise((V, G) => {
      var B;
      p(F.url, __spreadProps$3(__spreadValues$c(__spreadValues$c({}, N), F.options), {
        headers: __spreadValues$c(__spreadValues$c({}, headersToObject(N.headers)), headersToObject((B = F.options) == null ? void 0 : B.headers))
      })).then(async (q) => {
        if (b.value = q, y.value = q.status, U = await q[l.type](), u.afterFetch && y.value >= 200 && y.value < 300 && ({ data: U } = await u.afterFetch({ data: U, response: q })), P.value = U, !q.ok)
          throw new Error(q.statusText);
        return v.trigger(q), V(q);
      }).catch(async (q) => {
        let W = q.message || q.name;
        return u.onFetchError && ({ data: U, error: W } = await u.onFetchError({ data: U, error: q, response: b.value })), P.value = U, S.value = W, f.trigger(q), A ? G(q) : V(null);
      }).finally(() => {
        x(!1), k && k.stop(), h.trigger(null);
      });
    });
  }, O = resolveRef(u.refetch);
  watch([
    O,
    resolveRef(r)
  ], ([A]) => A && T(), { deep: !0 });
  const M = {
    isFinished: w,
    statusCode: y,
    response: b,
    error: S,
    data: P,
    isFetching: g,
    canAbort: E,
    aborted: _,
    abort: $,
    execute: T,
    onFetchResponse: v.on,
    onFetchError: f.on,
    onFetchFinally: h.on,
    get: D("GET"),
    put: D("PUT"),
    post: D("POST"),
    delete: D("DELETE"),
    patch: D("PATCH"),
    head: D("HEAD"),
    options: D("OPTIONS"),
    json: I("json"),
    text: I("text"),
    blob: I("blob"),
    arrayBuffer: I("arrayBuffer"),
    formData: I("formData")
  };
  function D(A) {
    return (L, N) => {
      if (!g.value) {
        l.method = A, l.payload = L, l.payloadType = N, isRef(l.payload) && watch([
          O,
          resolveRef(l.payload)
        ], ([F]) => F && T(), { deep: !0 });
        const R = resolveUnref(l.payload);
        return !N && R && Object.getPrototypeOf(R) === Object.prototype && !(R instanceof FormData) && (l.payloadType = "json"), __spreadProps$3(__spreadValues$c({}, M), {
          then(F, U) {
            return j().then(F, U);
          }
        });
      }
    };
  }
  function j() {
    return new Promise((A, L) => {
      until(w).toBe(!0).then(() => A(M)).catch((N) => L(N));
    });
  }
  function I(A) {
    return () => {
      if (!g.value)
        return l.type = A, __spreadProps$3(__spreadValues$c({}, M), {
          then(L, N) {
            return j().then(L, N);
          }
        });
    };
  }
  return u.immediate && setTimeout(T, 0), __spreadProps$3(__spreadValues$c({}, M), {
    then(A, L) {
      return j().then(A, L);
    }
  });
}
function joinPaths(r, s) {
  return !r.endsWith("/") && !s.startsWith("/") ? `${r}/${s}` : `${r}${s}`;
}
var __defProp$b = Object.defineProperty, __getOwnPropSymbols$c = Object.getOwnPropertySymbols, __hasOwnProp$c = Object.prototype.hasOwnProperty, __propIsEnum$c = Object.prototype.propertyIsEnumerable, __defNormalProp$b = (r, s, i) => s in r ? __defProp$b(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$b = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$c.call(s, i) && __defNormalProp$b(r, i, s[i]);
  if (__getOwnPropSymbols$c)
    for (var i of __getOwnPropSymbols$c(s))
      __propIsEnum$c.call(s, i) && __defNormalProp$b(r, i, s[i]);
  return r;
};
const DEFAULT_OPTIONS = {
  multiple: !0,
  accept: "*"
};
function useFileDialog(r = {}) {
  const {
    document: s = defaultDocument
  } = r, i = ref(null);
  let a;
  s && (a = s.createElement("input"), a.type = "file", a.onchange = (l) => {
    const p = l.target;
    i.value = p.files;
  });
  const c = (l) => {
    if (!a)
      return;
    const p = __spreadValues$b(__spreadValues$b(__spreadValues$b({}, DEFAULT_OPTIONS), r), l);
    a.multiple = p.multiple, a.accept = p.accept, hasOwn(p, "capture") && (a.capture = p.capture), a.click();
  }, u = () => {
    i.value = null, a && (a.value = "");
  };
  return {
    files: readonly(i),
    open: c,
    reset: u
  };
}
var __defProp$a = Object.defineProperty, __getOwnPropSymbols$b = Object.getOwnPropertySymbols, __hasOwnProp$b = Object.prototype.hasOwnProperty, __propIsEnum$b = Object.prototype.propertyIsEnumerable, __defNormalProp$a = (r, s, i) => s in r ? __defProp$a(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$a = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$b.call(s, i) && __defNormalProp$a(r, i, s[i]);
  if (__getOwnPropSymbols$b)
    for (var i of __getOwnPropSymbols$b(s))
      __propIsEnum$b.call(s, i) && __defNormalProp$a(r, i, s[i]);
  return r;
};
function useFileSystemAccess(r = {}) {
  const {
    window: s = defaultWindow,
    dataType: i = "Text"
  } = unref(r), a = s, c = useSupported(() => a && "showSaveFilePicker" in a && "showOpenFilePicker" in a), u = ref(), l = ref(), p = ref(), d = computed(() => {
    var S, P;
    return (P = (S = p.value) == null ? void 0 : S.name) != null ? P : "";
  }), m = computed(() => {
    var S, P;
    return (P = (S = p.value) == null ? void 0 : S.type) != null ? P : "";
  }), v = computed(() => {
    var S, P;
    return (P = (S = p.value) == null ? void 0 : S.size) != null ? P : 0;
  }), f = computed(() => {
    var S, P;
    return (P = (S = p.value) == null ? void 0 : S.lastModified) != null ? P : 0;
  });
  async function h(S = {}) {
    if (!c.value)
      return;
    const [P] = await a.showOpenFilePicker(__spreadValues$a(__spreadValues$a({}, unref(r)), S));
    u.value = P, await y(), await b();
  }
  async function w(S = {}) {
    c.value && (u.value = await a.showSaveFilePicker(__spreadValues$a(__spreadValues$a({}, unref(r)), S)), l.value = void 0, await y(), await b());
  }
  async function g(S = {}) {
    if (c.value) {
      if (!u.value)
        return _(S);
      if (l.value) {
        const P = await u.value.createWritable();
        await P.write(l.value), await P.close();
      }
      await y();
    }
  }
  async function _(S = {}) {
    if (c.value) {
      if (u.value = await a.showSaveFilePicker(__spreadValues$a(__spreadValues$a({}, unref(r)), S)), l.value) {
        const P = await u.value.createWritable();
        await P.write(l.value), await P.close();
      }
      await y();
    }
  }
  async function y() {
    var S;
    p.value = await ((S = u.value) == null ? void 0 : S.getFile());
  }
  async function b() {
    var S, P;
    unref(i) === "Text" && (l.value = await ((S = p.value) == null ? void 0 : S.text())), unref(i) === "ArrayBuffer" && (l.value = await ((P = p.value) == null ? void 0 : P.arrayBuffer())), unref(i) === "Blob" && (l.value = p.value);
  }
  return watch(() => unref(i), b), {
    isSupported: c,
    data: l,
    file: p,
    fileName: d,
    fileMIME: m,
    fileSize: v,
    fileLastModified: f,
    open: h,
    create: w,
    save: g,
    saveAs: _,
    updateData: b
  };
}
function useFocus(r, s = {}) {
  const { initialValue: i = !1 } = s, a = useActiveElement(s), c = computed(() => unrefElement(r)), u = computed({
    get() {
      return isDef(a.value) && isDef(c.value) && a.value === c.value;
    },
    set(l) {
      var p, d;
      !l && u.value && ((p = c.value) == null || p.blur()), l && !u.value && ((d = c.value) == null || d.focus());
    }
  });
  return watch(c, () => {
    u.value = i;
  }, { immediate: !0, flush: "post" }), { focused: u };
}
function useFocusWithin(r, s = {}) {
  const i = useActiveElement(s), a = computed(() => unrefElement(r));
  return { focused: computed(() => a.value && i.value ? a.value.contains(i.value) : !1) };
}
function useFps(r) {
  var s;
  const i = ref(0);
  if (typeof performance > "u")
    return i;
  const a = (s = r == null ? void 0 : r.every) != null ? s : 10;
  let c = performance.now(), u = 0;
  return useRafFn(() => {
    if (u += 1, u >= a) {
      const l = performance.now(), p = l - c;
      i.value = Math.round(1e3 / (p / u)), c = l, u = 0;
    }
  }), i;
}
const functionsMap = [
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
function useFullscreen(r, s = {}) {
  const { document: i = defaultDocument, autoExit: a = !1 } = s, c = r || (i == null ? void 0 : i.querySelector("html")), u = ref(!1);
  let l = functionsMap[0];
  const p = useSupported(() => {
    if (i) {
      for (const _ of functionsMap)
        if (_[1] in i)
          return l = _, !0;
    } else
      return !1;
    return !1;
  }), [d, m, v, , f] = l;
  async function h() {
    p.value && (i != null && i[v] && await i[m](), u.value = !1);
  }
  async function w() {
    if (!p.value)
      return;
    await h();
    const _ = unrefElement(c);
    _ && (await _[d](), u.value = !0);
  }
  async function g() {
    u.value ? await h() : await w();
  }
  return i && useEventListener(i, f, () => {
    u.value = !!(i != null && i[v]);
  }, !1), a && tryOnScopeDispose(h), {
    isSupported: p,
    isFullscreen: u,
    enter: w,
    exit: h,
    toggle: g
  };
}
function mapGamepadToXbox360Controller(r) {
  return computed(() => r.value ? {
    buttons: {
      a: r.value.buttons[0],
      b: r.value.buttons[1],
      x: r.value.buttons[2],
      y: r.value.buttons[3]
    },
    bumper: {
      left: r.value.buttons[4],
      right: r.value.buttons[5]
    },
    triggers: {
      left: r.value.buttons[6],
      right: r.value.buttons[7]
    },
    stick: {
      left: {
        horizontal: r.value.axes[0],
        vertical: r.value.axes[1],
        button: r.value.buttons[10]
      },
      right: {
        horizontal: r.value.axes[2],
        vertical: r.value.axes[3],
        button: r.value.buttons[11]
      }
    },
    dpad: {
      up: r.value.buttons[12],
      down: r.value.buttons[13],
      left: r.value.buttons[14],
      right: r.value.buttons[15]
    },
    back: r.value.buttons[8],
    start: r.value.buttons[9]
  } : null);
}
function useGamepad(r = {}) {
  const {
    navigator: s = defaultNavigator
  } = r, i = useSupported(() => s && "getGamepads" in s), a = ref([]), c = createEventHook(), u = createEventHook(), l = (w) => {
    const g = [], _ = "vibrationActuator" in w ? w.vibrationActuator : null;
    return _ && g.push(_), w.hapticActuators && g.push(...w.hapticActuators), {
      id: w.id,
      hapticActuators: g,
      index: w.index,
      mapping: w.mapping,
      connected: w.connected,
      timestamp: w.timestamp,
      axes: w.axes.map((y) => y),
      buttons: w.buttons.map((y) => ({ pressed: y.pressed, touched: y.touched, value: y.value }))
    };
  }, p = () => {
    const w = (s == null ? void 0 : s.getGamepads()) || [];
    for (let g = 0; g < w.length; ++g) {
      const _ = w[g];
      if (_) {
        const y = a.value.findIndex(({ index: b }) => b === _.index);
        y > -1 && (a.value[y] = l(_));
      }
    }
  }, { isActive: d, pause: m, resume: v } = useRafFn(p), f = (w) => {
    a.value.some(({ index: g }) => g === w.index) || (a.value.push(l(w)), c.trigger(w.index)), v();
  }, h = (w) => {
    a.value = a.value.filter((g) => g.index !== w.index), u.trigger(w.index);
  };
  return useEventListener("gamepadconnected", (w) => f(w.gamepad)), useEventListener("gamepaddisconnected", (w) => h(w.gamepad)), tryOnMounted(() => {
    const w = (s == null ? void 0 : s.getGamepads()) || [];
    if (w)
      for (let g = 0; g < w.length; ++g) {
        const _ = w[g];
        _ && f(_);
      }
  }), m(), {
    isSupported: i,
    onConnected: c.on,
    onDisconnected: u.on,
    gamepads: a,
    pause: m,
    resume: v,
    isActive: d
  };
}
function useGeolocation(r = {}) {
  const {
    enableHighAccuracy: s = !0,
    maximumAge: i = 3e4,
    timeout: a = 27e3,
    navigator: c = defaultNavigator,
    immediate: u = !0
  } = r, l = useSupported(() => c && "geolocation" in c), p = ref(null), d = ref(null), m = ref({
    accuracy: 0,
    latitude: 1 / 0,
    longitude: 1 / 0,
    altitude: null,
    altitudeAccuracy: null,
    heading: null,
    speed: null
  });
  function v(g) {
    p.value = g.timestamp, m.value = g.coords, d.value = null;
  }
  let f;
  function h() {
    l.value && (f = c.geolocation.watchPosition(v, (g) => d.value = g, {
      enableHighAccuracy: s,
      maximumAge: i,
      timeout: a
    }));
  }
  u && h();
  function w() {
    f && c && c.geolocation.clearWatch(f);
  }
  return tryOnScopeDispose(() => {
    w();
  }), {
    isSupported: l,
    coords: m,
    locatedAt: p,
    error: d,
    resume: h,
    pause: w
  };
}
const defaultEvents$1 = ["mousemove", "mousedown", "resize", "keydown", "touchstart", "wheel"], oneMinute = 6e4;
function useIdle(r = oneMinute, s = {}) {
  const {
    initialState: i = !1,
    listenForVisibilityChange: a = !0,
    events: c = defaultEvents$1,
    window: u = defaultWindow,
    eventFilter: l = throttleFilter(50)
  } = s, p = ref(i), d = ref(timestamp());
  let m;
  const v = createFilterWrapper(l, () => {
    p.value = !1, d.value = timestamp(), clearTimeout(m), m = setTimeout(() => p.value = !0, r);
  });
  if (u) {
    const f = u.document;
    for (const h of c)
      useEventListener(u, h, v, { passive: !0 });
    a && useEventListener(f, "visibilitychange", () => {
      f.hidden || v();
    });
  }
  return m = setTimeout(() => p.value = !0, r), { idle: p, lastActive: d };
}
var __defProp$9 = Object.defineProperty, __getOwnPropSymbols$a = Object.getOwnPropertySymbols, __hasOwnProp$a = Object.prototype.hasOwnProperty, __propIsEnum$a = Object.prototype.propertyIsEnumerable, __defNormalProp$9 = (r, s, i) => s in r ? __defProp$9(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$9 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$a.call(s, i) && __defNormalProp$9(r, i, s[i]);
  if (__getOwnPropSymbols$a)
    for (var i of __getOwnPropSymbols$a(s))
      __propIsEnum$a.call(s, i) && __defNormalProp$9(r, i, s[i]);
  return r;
};
async function loadImage(r) {
  return new Promise((s, i) => {
    const a = new Image(), { src: c, srcset: u, sizes: l } = r;
    a.src = c, u && (a.srcset = u), l && (a.sizes = l), a.onload = () => s(a), a.onerror = i;
  });
}
const useImage = (r, s = {}) => {
  const i = useAsyncState(() => loadImage(resolveUnref(r)), void 0, __spreadValues$9({
    resetOnExecute: !0
  }, s));
  return watch(() => resolveUnref(r), () => i.execute(s.delay), { deep: !0 }), i;
}, ARRIVED_STATE_THRESHOLD_PIXELS = 1;
function useScroll(r, s = {}) {
  const {
    throttle: i = 0,
    idle: a = 200,
    onStop: c = noop,
    onScroll: u = noop,
    offset: l = {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    },
    eventListenerOptions: p = {
      capture: !1,
      passive: !0
    },
    behavior: d = "auto"
  } = s, m = ref(0), v = ref(0), f = computed({
    get() {
      return m.value;
    },
    set(P) {
      w(P, void 0);
    }
  }), h = computed({
    get() {
      return v.value;
    },
    set(P) {
      w(void 0, P);
    }
  });
  function w(P, E) {
    var C, k, $;
    const x = resolveUnref(r);
    x && (($ = x instanceof Document ? document.body : x) == null || $.scrollTo({
      top: (C = resolveUnref(E)) != null ? C : h.value,
      left: (k = resolveUnref(P)) != null ? k : f.value,
      behavior: resolveUnref(d)
    }));
  }
  const g = ref(!1), _ = reactive({
    left: !0,
    right: !1,
    top: !0,
    bottom: !1
  }), y = reactive({
    left: !1,
    right: !1,
    top: !1,
    bottom: !1
  }), b = useDebounceFn((P) => {
    g.value = !1, y.left = !1, y.right = !1, y.top = !1, y.bottom = !1, c(P);
  }, i + a), S = (P) => {
    const E = P.target === document ? P.target.documentElement : P.target, C = E.scrollLeft;
    y.left = C < m.value, y.right = C > v.value, _.left = C <= 0 + (l.left || 0), _.right = C + E.clientWidth >= E.scrollWidth - (l.right || 0) - ARRIVED_STATE_THRESHOLD_PIXELS, m.value = C;
    let k = E.scrollTop;
    P.target === document && !k && (k = document.body.scrollTop), y.top = k < v.value, y.bottom = k > v.value, _.top = k <= 0 + (l.top || 0), _.bottom = k + E.clientHeight >= E.scrollHeight - (l.bottom || 0) - ARRIVED_STATE_THRESHOLD_PIXELS, v.value = k, g.value = !0, b(P), u(P);
  };
  return useEventListener(r, "scroll", i ? useThrottleFn(S, i, !0, !1) : S, p), {
    x: f,
    y: h,
    isScrolling: g,
    arrivedState: _,
    directions: y
  };
}
var __defProp$8 = Object.defineProperty, __defProps$2 = Object.defineProperties, __getOwnPropDescs$2 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$9 = Object.getOwnPropertySymbols, __hasOwnProp$9 = Object.prototype.hasOwnProperty, __propIsEnum$9 = Object.prototype.propertyIsEnumerable, __defNormalProp$8 = (r, s, i) => s in r ? __defProp$8(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$8 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$9.call(s, i) && __defNormalProp$8(r, i, s[i]);
  if (__getOwnPropSymbols$9)
    for (var i of __getOwnPropSymbols$9(s))
      __propIsEnum$9.call(s, i) && __defNormalProp$8(r, i, s[i]);
  return r;
}, __spreadProps$2 = (r, s) => __defProps$2(r, __getOwnPropDescs$2(s));
function useInfiniteScroll(r, s, i = {}) {
  var a, c;
  const u = (a = i.direction) != null ? a : "bottom", l = reactive(useScroll(r, __spreadProps$2(__spreadValues$8({}, i), {
    offset: __spreadValues$8({
      [u]: (c = i.distance) != null ? c : 0
    }, i.offset)
  })));
  watch(() => l.arrivedState[u], async (p) => {
    var d, m;
    if (p) {
      const v = resolveUnref(r), f = {
        height: (d = v == null ? void 0 : v.scrollHeight) != null ? d : 0,
        width: (m = v == null ? void 0 : v.scrollWidth) != null ? m : 0
      };
      await s(l), i.preserveScrollPosition && v && nextTick(() => {
        v.scrollTo({
          top: v.scrollHeight - f.height,
          left: v.scrollWidth - f.width
        });
      });
    }
  });
}
function useIntersectionObserver(r, s, i = {}) {
  const {
    root: a,
    rootMargin: c = "0px",
    threshold: u = 0.1,
    window: l = defaultWindow
  } = i, p = useSupported(() => l && "IntersectionObserver" in l);
  let d = noop;
  const m = p.value ? watch(() => ({
    el: unrefElement(r),
    root: unrefElement(a)
  }), ({ el: f, root: h }) => {
    if (d(), !f)
      return;
    const w = new IntersectionObserver(s, {
      root: h,
      rootMargin: c,
      threshold: u
    });
    w.observe(f), d = () => {
      w.disconnect(), d = noop;
    };
  }, { immediate: !0, flush: "post" }) : noop, v = () => {
    d(), m();
  };
  return tryOnScopeDispose(v), {
    isSupported: p,
    stop: v
  };
}
const defaultEvents = ["mousedown", "mouseup", "keydown", "keyup"];
function useKeyModifier(r, s = {}) {
  const {
    events: i = defaultEvents,
    document: a = defaultDocument,
    initial: c = null
  } = s, u = ref(c);
  return a && i.forEach((l) => {
    useEventListener(a, l, (p) => {
      typeof p.getModifierState == "function" && (u.value = p.getModifierState(r));
    });
  }), u;
}
function useLocalStorage(r, s, i = {}) {
  const { window: a = defaultWindow } = i;
  return useStorage(r, s, a == null ? void 0 : a.localStorage, i);
}
const DefaultMagicKeysAliasMap = {
  ctrl: "control",
  command: "meta",
  cmd: "meta",
  option: "alt",
  up: "arrowup",
  down: "arrowdown",
  left: "arrowleft",
  right: "arrowright"
};
function useMagicKeys(r = {}) {
  const {
    reactive: s = !1,
    target: i = defaultWindow,
    aliasMap: a = DefaultMagicKeysAliasMap,
    passive: c = !0,
    onEventFired: u = noop
  } = r, l = reactive(/* @__PURE__ */ new Set()), p = {
    toJSON() {
      return {};
    },
    current: l
  }, d = s ? reactive(p) : p, m = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set();
  function f(_, y) {
    _ in d && (s ? d[_] = y : d[_].value = y);
  }
  function h() {
    l.clear();
    for (const _ of v)
      f(_, !1);
  }
  function w(_, y) {
    var b, S;
    const P = (b = _.key) == null ? void 0 : b.toLowerCase(), C = [(S = _.code) == null ? void 0 : S.toLowerCase(), P].filter(Boolean);
    P && (y ? l.add(P) : l.delete(P));
    for (const k of C)
      v.add(k), f(k, y);
    P === "meta" && !y ? (m.forEach((k) => {
      l.delete(k), f(k, !1);
    }), m.clear()) : typeof _.getModifierState == "function" && _.getModifierState("Meta") && y && [...l, ...C].forEach((k) => m.add(k));
  }
  useEventListener(i, "keydown", (_) => (w(_, !0), u(_)), { passive: c }), useEventListener(i, "keyup", (_) => (w(_, !1), u(_)), { passive: c }), useEventListener("blur", h, { passive: !0 }), useEventListener("focus", h, { passive: !0 });
  const g = new Proxy(d, {
    get(_, y, b) {
      if (typeof y != "string")
        return Reflect.get(_, y, b);
      if (y = y.toLowerCase(), y in a && (y = a[y]), !(y in d))
        if (/[+_-]/.test(y)) {
          const P = y.split(/[+_-]/g).map((E) => E.trim());
          d[y] = computed(() => P.every((E) => unref(g[E])));
        } else
          d[y] = ref(!1);
      const S = Reflect.get(_, y, b);
      return s ? unref(S) : S;
    }
  });
  return g;
}
var __defProp$7 = Object.defineProperty, __getOwnPropSymbols$8 = Object.getOwnPropertySymbols, __hasOwnProp$8 = Object.prototype.hasOwnProperty, __propIsEnum$8 = Object.prototype.propertyIsEnumerable, __defNormalProp$7 = (r, s, i) => s in r ? __defProp$7(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$7 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$8.call(s, i) && __defNormalProp$7(r, i, s[i]);
  if (__getOwnPropSymbols$8)
    for (var i of __getOwnPropSymbols$8(s))
      __propIsEnum$8.call(s, i) && __defNormalProp$7(r, i, s[i]);
  return r;
};
function usingElRef(r, s) {
  resolveUnref(r) && s(resolveUnref(r));
}
function timeRangeToArray(r) {
  let s = [];
  for (let i = 0; i < r.length; ++i)
    s = [...s, [r.start(i), r.end(i)]];
  return s;
}
function tracksToArray(r) {
  return Array.from(r).map(({ label: s, kind: i, language: a, mode: c, activeCues: u, cues: l, inBandMetadataTrackDispatchType: p }, d) => ({ id: d, label: s, kind: i, language: a, mode: c, activeCues: u, cues: l, inBandMetadataTrackDispatchType: p }));
}
const defaultOptions = {
  src: "",
  tracks: []
};
function useMediaControls(r, s = {}) {
  s = __spreadValues$7(__spreadValues$7({}, defaultOptions), s);
  const {
    document: i = defaultDocument
  } = s, a = ref(0), c = ref(0), u = ref(!1), l = ref(1), p = ref(!1), d = ref(!1), m = ref(!1), v = ref(1), f = ref(!1), h = ref([]), w = ref([]), g = ref(-1), _ = ref(!1), y = ref(!1), b = i && "pictureInPictureEnabled" in i, S = createEventHook(), P = (O) => {
    usingElRef(r, (M) => {
      if (O) {
        const D = isNumber(O) ? O : O.id;
        M.textTracks[D].mode = "disabled";
      } else
        for (let D = 0; D < M.textTracks.length; ++D)
          M.textTracks[D].mode = "disabled";
      g.value = -1;
    });
  }, E = (O, M = !0) => {
    usingElRef(r, (D) => {
      const j = isNumber(O) ? O : O.id;
      M && P(), D.textTracks[j].mode = "showing", g.value = j;
    });
  }, C = () => new Promise((O, M) => {
    usingElRef(r, async (D) => {
      b && (_.value ? i.exitPictureInPicture().then(O).catch(M) : D.requestPictureInPicture().then(O).catch(M));
    });
  });
  watchEffect(() => {
    if (!i)
      return;
    const O = resolveUnref(r);
    if (!O)
      return;
    const M = resolveUnref(s.src);
    let D = [];
    M && (isString(M) ? D = [{ src: M }] : Array.isArray(M) ? D = M : isObject(M) && (D = [M]), O.querySelectorAll("source").forEach((j) => {
      j.removeEventListener("error", S.trigger), j.remove();
    }), D.forEach(({ src: j, type: I }) => {
      const A = i.createElement("source");
      A.setAttribute("src", j), A.setAttribute("type", I || ""), A.addEventListener("error", S.trigger), O.appendChild(A);
    }), O.load());
  }), tryOnScopeDispose(() => {
    const O = resolveUnref(r);
    O && O.querySelectorAll("source").forEach((M) => M.removeEventListener("error", S.trigger));
  }), watch(l, (O) => {
    const M = resolveUnref(r);
    M && (M.volume = O);
  }), watch(y, (O) => {
    const M = resolveUnref(r);
    M && (M.muted = O);
  }), watch(v, (O) => {
    const M = resolveUnref(r);
    M && (M.playbackRate = O);
  }), watchEffect(() => {
    if (!i)
      return;
    const O = resolveUnref(s.tracks), M = resolveUnref(r);
    !O || !O.length || !M || (M.querySelectorAll("track").forEach((D) => D.remove()), O.forEach(({ default: D, kind: j, label: I, src: A, srcLang: L }, N) => {
      const R = i.createElement("track");
      R.default = D || !1, R.kind = j, R.label = I, R.src = A, R.srclang = L, R.default && (g.value = N), M.appendChild(R);
    }));
  });
  const { ignoreUpdates: k } = watchIgnorable(a, (O) => {
    const M = resolveUnref(r);
    M && (M.currentTime = O);
  }), { ignoreUpdates: $ } = watchIgnorable(m, (O) => {
    const M = resolveUnref(r);
    M && (O ? M.play() : M.pause());
  });
  useEventListener(r, "timeupdate", () => k(() => a.value = resolveUnref(r).currentTime)), useEventListener(r, "durationchange", () => c.value = resolveUnref(r).duration), useEventListener(r, "progress", () => h.value = timeRangeToArray(resolveUnref(r).buffered)), useEventListener(r, "seeking", () => u.value = !0), useEventListener(r, "seeked", () => u.value = !1), useEventListener(r, "waiting", () => p.value = !0), useEventListener(r, "playing", () => {
    p.value = !1, d.value = !1;
  }), useEventListener(r, "ratechange", () => v.value = resolveUnref(r).playbackRate), useEventListener(r, "stalled", () => f.value = !0), useEventListener(r, "ended", () => d.value = !0), useEventListener(r, "pause", () => $(() => m.value = !1)), useEventListener(r, "play", () => $(() => m.value = !0)), useEventListener(r, "enterpictureinpicture", () => _.value = !0), useEventListener(r, "leavepictureinpicture", () => _.value = !1), useEventListener(r, "volumechange", () => {
    const O = resolveUnref(r);
    O && (l.value = O.volume, y.value = O.muted);
  });
  const x = [], T = watch([r], () => {
    const O = resolveUnref(r);
    O && (T(), x[0] = useEventListener(O.textTracks, "addtrack", () => w.value = tracksToArray(O.textTracks)), x[1] = useEventListener(O.textTracks, "removetrack", () => w.value = tracksToArray(O.textTracks)), x[2] = useEventListener(O.textTracks, "change", () => w.value = tracksToArray(O.textTracks)));
  });
  return tryOnScopeDispose(() => x.forEach((O) => O())), {
    currentTime: a,
    duration: c,
    waiting: p,
    seeking: u,
    ended: d,
    stalled: f,
    buffered: h,
    playing: m,
    rate: v,
    volume: l,
    muted: y,
    tracks: w,
    selectedTrack: g,
    enableTrack: E,
    disableTrack: P,
    supportsPictureInPicture: b,
    togglePictureInPicture: C,
    isPictureInPicture: _,
    onSourceError: S.on
  };
}
const getMapVue2Compat = () => {
  const r = reactive({});
  return {
    get: (s) => r[s],
    set: (s, i) => set$1(r, s, i),
    has: (s) => hasOwn(r, s),
    delete: (s) => del(r, s),
    clear: () => {
      Object.keys(r).forEach((s) => {
        del(r, s);
      });
    }
  };
};
function useMemoize(r, s) {
  const a = (() => s != null && s.cache ? reactive(s.cache) : isVue2 ? getMapVue2Compat() : reactive(/* @__PURE__ */ new Map()))(), c = (...v) => s != null && s.getKey ? s.getKey(...v) : JSON.stringify(v), u = (v, ...f) => (a.set(v, r(...f)), a.get(v)), l = (...v) => u(c(...v), ...v), p = (...v) => {
    a.delete(c(...v));
  }, d = () => {
    a.clear();
  }, m = (...v) => {
    const f = c(...v);
    return a.has(f) ? a.get(f) : u(f, ...v);
  };
  return m.load = l, m.delete = p, m.clear = d, m.generateKey = c, m.cache = a, m;
}
function useMemory(r = {}) {
  const s = ref(), i = useSupported(() => typeof performance < "u" && "memory" in performance);
  if (i.value) {
    const { interval: a = 1e3 } = r;
    useIntervalFn(() => {
      s.value = performance.memory;
    }, a, { immediate: r.immediate, immediateCallback: r.immediateCallback });
  }
  return { isSupported: i, memory: s };
}
function useMounted() {
  const r = ref(!1);
  return onMounted(() => {
    r.value = !0;
  }), r;
}
function useMouse(r = {}) {
  const {
    type: s = "page",
    touch: i = !0,
    resetOnTouchEnds: a = !1,
    initialValue: c = { x: 0, y: 0 },
    window: u = defaultWindow,
    eventFilter: l
  } = r, p = ref(c.x), d = ref(c.y), m = ref(null), v = (_) => {
    s === "page" ? (p.value = _.pageX, d.value = _.pageY) : s === "client" ? (p.value = _.clientX, d.value = _.clientY) : s === "movement" && (p.value = _.movementX, d.value = _.movementY), m.value = "mouse";
  }, f = () => {
    p.value = c.x, d.value = c.y;
  }, h = (_) => {
    if (_.touches.length > 0) {
      const y = _.touches[0];
      s === "page" ? (p.value = y.pageX, d.value = y.pageY) : s === "client" && (p.value = y.clientX, d.value = y.clientY), m.value = "touch";
    }
  }, w = (_) => l === void 0 ? v(_) : l(() => v(_), {}), g = (_) => l === void 0 ? h(_) : l(() => h(_), {});
  return u && (useEventListener(u, "mousemove", w, { passive: !0 }), useEventListener(u, "dragover", w, { passive: !0 }), i && s !== "movement" && (useEventListener(u, "touchstart", g, { passive: !0 }), useEventListener(u, "touchmove", g, { passive: !0 }), a && useEventListener(u, "touchend", f, { passive: !0 }))), {
    x: p,
    y: d,
    sourceType: m
  };
}
function useMouseInElement(r, s = {}) {
  const {
    handleOutside: i = !0,
    window: a = defaultWindow
  } = s, { x: c, y: u, sourceType: l } = useMouse(s), p = ref(r ?? (a == null ? void 0 : a.document.body)), d = ref(0), m = ref(0), v = ref(0), f = ref(0), h = ref(0), w = ref(0), g = ref(!0);
  let _ = () => {
  };
  return a && (_ = watch([p, c, u], () => {
    const y = unrefElement(p);
    if (!y)
      return;
    const {
      left: b,
      top: S,
      width: P,
      height: E
    } = y.getBoundingClientRect();
    v.value = b + a.pageXOffset, f.value = S + a.pageYOffset, h.value = E, w.value = P;
    const C = c.value - v.value, k = u.value - f.value;
    g.value = P === 0 || E === 0 || C < 0 || k < 0 || C > P || k > E, (i || !g.value) && (d.value = C, m.value = k);
  }, { immediate: !0 }), useEventListener(document, "mouseleave", () => {
    g.value = !0;
  })), {
    x: c,
    y: u,
    sourceType: l,
    elementX: d,
    elementY: m,
    elementPositionX: v,
    elementPositionY: f,
    elementHeight: h,
    elementWidth: w,
    isOutside: g,
    stop: _
  };
}
function useMousePressed(r = {}) {
  const {
    touch: s = !0,
    drag: i = !0,
    initialValue: a = !1,
    window: c = defaultWindow
  } = r, u = ref(a), l = ref(null);
  if (!c)
    return {
      pressed: u,
      sourceType: l
    };
  const p = (v) => () => {
    u.value = !0, l.value = v;
  }, d = () => {
    u.value = !1, l.value = null;
  }, m = computed(() => unrefElement(r.target) || c);
  return useEventListener(m, "mousedown", p("mouse"), { passive: !0 }), useEventListener(c, "mouseleave", d, { passive: !0 }), useEventListener(c, "mouseup", d, { passive: !0 }), i && (useEventListener(m, "dragstart", p("mouse"), { passive: !0 }), useEventListener(c, "drop", d, { passive: !0 }), useEventListener(c, "dragend", d, { passive: !0 })), s && (useEventListener(m, "touchstart", p("touch"), { passive: !0 }), useEventListener(c, "touchend", d, { passive: !0 }), useEventListener(c, "touchcancel", d, { passive: !0 })), {
    pressed: u,
    sourceType: l
  };
}
var __getOwnPropSymbols$7 = Object.getOwnPropertySymbols, __hasOwnProp$7 = Object.prototype.hasOwnProperty, __propIsEnum$7 = Object.prototype.propertyIsEnumerable, __objRest$1 = (r, s) => {
  var i = {};
  for (var a in r)
    __hasOwnProp$7.call(r, a) && s.indexOf(a) < 0 && (i[a] = r[a]);
  if (r != null && __getOwnPropSymbols$7)
    for (var a of __getOwnPropSymbols$7(r))
      s.indexOf(a) < 0 && __propIsEnum$7.call(r, a) && (i[a] = r[a]);
  return i;
};
function useMutationObserver(r, s, i = {}) {
  const a = i, { window: c = defaultWindow } = a, u = __objRest$1(a, ["window"]);
  let l;
  const p = useSupported(() => c && "MutationObserver" in c), d = () => {
    l && (l.disconnect(), l = void 0);
  }, m = watch(() => unrefElement(r), (f) => {
    d(), p.value && c && f && (l = new MutationObserver(s), l.observe(f, u));
  }, { immediate: !0 }), v = () => {
    d(), m();
  };
  return tryOnScopeDispose(v), {
    isSupported: p,
    stop: v
  };
}
const useNavigatorLanguage = (r = {}) => {
  const { window: s = defaultWindow } = r, i = s == null ? void 0 : s.navigator, a = useSupported(() => i && "language" in i), c = ref(i == null ? void 0 : i.language);
  return useEventListener(s, "languagechange", () => {
    i && (c.value = i.language);
  }), {
    isSupported: a,
    language: c
  };
};
function useNetwork(r = {}) {
  const { window: s = defaultWindow } = r, i = s == null ? void 0 : s.navigator, a = useSupported(() => i && "connection" in i), c = ref(!0), u = ref(!1), l = ref(void 0), p = ref(void 0), d = ref(void 0), m = ref(void 0), v = ref(void 0), f = ref(void 0), h = ref("unknown"), w = a.value && i.connection;
  function g() {
    i && (c.value = i.onLine, l.value = c.value ? void 0 : Date.now(), p.value = c.value ? Date.now() : void 0, w && (d.value = w.downlink, m.value = w.downlinkMax, f.value = w.effectiveType, v.value = w.rtt, u.value = w.saveData, h.value = w.type));
  }
  return s && (useEventListener(s, "offline", () => {
    c.value = !1, l.value = Date.now();
  }), useEventListener(s, "online", () => {
    c.value = !0, p.value = Date.now();
  })), w && useEventListener(w, "change", g, !1), g(), {
    isSupported: a,
    isOnline: c,
    saveData: u,
    offlineAt: l,
    onlineAt: p,
    downlink: d,
    downlinkMax: m,
    effectiveType: f,
    rtt: v,
    type: h
  };
}
var __defProp$6 = Object.defineProperty, __getOwnPropSymbols$6 = Object.getOwnPropertySymbols, __hasOwnProp$6 = Object.prototype.hasOwnProperty, __propIsEnum$6 = Object.prototype.propertyIsEnumerable, __defNormalProp$6 = (r, s, i) => s in r ? __defProp$6(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$6 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$6.call(s, i) && __defNormalProp$6(r, i, s[i]);
  if (__getOwnPropSymbols$6)
    for (var i of __getOwnPropSymbols$6(s))
      __propIsEnum$6.call(s, i) && __defNormalProp$6(r, i, s[i]);
  return r;
};
function useNow(r = {}) {
  const {
    controls: s = !1,
    interval: i = "requestAnimationFrame"
  } = r, a = ref(new Date()), c = () => a.value = new Date(), u = i === "requestAnimationFrame" ? useRafFn(c, { immediate: !0 }) : useIntervalFn(c, i, { immediate: !0 });
  return s ? __spreadValues$6({
    now: a
  }, u) : a;
}
function useObjectUrl(r) {
  const s = ref(), i = () => {
    s.value && URL.revokeObjectURL(s.value), s.value = void 0;
  };
  return watch(() => unref(r), (a) => {
    i(), a && (s.value = URL.createObjectURL(a));
  }, { immediate: !0 }), tryOnScopeDispose(i), readonly(s);
}
function useClamp(r, s, i) {
  const a = ref(r);
  return computed({
    get() {
      return a.value = clamp(a.value, resolveUnref(s), resolveUnref(i));
    },
    set(c) {
      a.value = clamp(c, resolveUnref(s), resolveUnref(i));
    }
  });
}
function useOffsetPagination(r) {
  const {
    total: s = 1 / 0,
    pageSize: i = 10,
    page: a = 1,
    onPageChange: c = noop,
    onPageSizeChange: u = noop,
    onPageCountChange: l = noop
  } = r, p = useClamp(i, 1, 1 / 0), d = computed(() => Math.max(1, Math.ceil(unref(s) / unref(p)))), m = useClamp(a, 1, d), v = computed(() => m.value === 1), f = computed(() => m.value === d.value);
  isRef(a) && syncRef(a, m), isRef(i) && syncRef(i, p);
  function h() {
    m.value--;
  }
  function w() {
    m.value++;
  }
  const g = {
    currentPage: m,
    currentPageSize: p,
    pageCount: d,
    isFirstPage: v,
    isLastPage: f,
    prev: h,
    next: w
  };
  return watch(m, () => {
    c(reactive(g));
  }), watch(p, () => {
    u(reactive(g));
  }), watch(d, () => {
    l(reactive(g));
  }), g;
}
function useOnline(r = {}) {
  const { isOnline: s } = useNetwork(r);
  return s;
}
function usePageLeave(r = {}) {
  const { window: s = defaultWindow } = r, i = ref(!1), a = (c) => {
    if (!s)
      return;
    c = c || s.event;
    const u = c.relatedTarget || c.toElement;
    i.value = !u;
  };
  return s && (useEventListener(s, "mouseout", a, { passive: !0 }), useEventListener(s.document, "mouseleave", a, { passive: !0 }), useEventListener(s.document, "mouseenter", a, { passive: !0 })), i;
}
function useParallax(r, s = {}) {
  const {
    deviceOrientationTiltAdjust: i = (_) => _,
    deviceOrientationRollAdjust: a = (_) => _,
    mouseTiltAdjust: c = (_) => _,
    mouseRollAdjust: u = (_) => _,
    window: l = defaultWindow
  } = s, p = reactive(useDeviceOrientation({ window: l })), {
    elementX: d,
    elementY: m,
    elementWidth: v,
    elementHeight: f
  } = useMouseInElement(r, { handleOutside: !1, window: l }), h = computed(() => p.isSupported && (p.alpha != null && p.alpha !== 0 || p.gamma != null && p.gamma !== 0) ? "deviceOrientation" : "mouse"), w = computed(() => {
    if (h.value === "deviceOrientation") {
      const _ = -p.beta / 90;
      return a(_);
    } else {
      const _ = -(m.value - f.value / 2) / f.value;
      return u(_);
    }
  }), g = computed(() => {
    if (h.value === "deviceOrientation") {
      const _ = p.gamma / 90;
      return i(_);
    } else {
      const _ = (d.value - v.value / 2) / v.value;
      return c(_);
    }
  });
  return { roll: w, tilt: g, source: h };
}
var __defProp$5 = Object.defineProperty, __defProps$1 = Object.defineProperties, __getOwnPropDescs$1 = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$5 = Object.getOwnPropertySymbols, __hasOwnProp$5 = Object.prototype.hasOwnProperty, __propIsEnum$5 = Object.prototype.propertyIsEnumerable, __defNormalProp$5 = (r, s, i) => s in r ? __defProp$5(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$5 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$5.call(s, i) && __defNormalProp$5(r, i, s[i]);
  if (__getOwnPropSymbols$5)
    for (var i of __getOwnPropSymbols$5(s))
      __propIsEnum$5.call(s, i) && __defNormalProp$5(r, i, s[i]);
  return r;
}, __spreadProps$1 = (r, s) => __defProps$1(r, __getOwnPropDescs$1(s));
const defaultState = {
  x: 0,
  y: 0,
  pointerId: 0,
  pressure: 0,
  tiltX: 0,
  tiltY: 0,
  width: 0,
  height: 0,
  twist: 0,
  pointerType: null
}, keys = /* @__PURE__ */ Object.keys(defaultState);
function usePointer(r = {}) {
  const {
    target: s = defaultWindow
  } = r, i = ref(!1), a = ref(r.initialValue || {});
  Object.assign(a.value, defaultState, a.value);
  const c = (u) => {
    i.value = !0, !(r.pointerTypes && !r.pointerTypes.includes(u.pointerType)) && (a.value = objectPick(u, keys, !1));
  };
  return s && (useEventListener(s, "pointerdown", c, { passive: !0 }), useEventListener(s, "pointermove", c, { passive: !0 }), useEventListener(s, "pointerleave", () => i.value = !1, { passive: !0 })), __spreadProps$1(__spreadValues$5({}, toRefs(a)), {
    isInside: i
  });
}
function usePointerLock(r, s = {}) {
  const { document: i = defaultDocument, pointerLockOptions: a } = s, c = useSupported(() => i && "pointerLockElement" in i), u = ref(), l = ref();
  let p;
  c.value && (useEventListener(i, "pointerlockchange", () => {
    var v;
    const f = (v = i.pointerLockElement) != null ? v : u.value;
    p && f === p && (u.value = i.pointerLockElement, u.value || (p = l.value = null));
  }), useEventListener(i, "pointerlockerror", () => {
    var v;
    const f = (v = i.pointerLockElement) != null ? v : u.value;
    if (p && f === p) {
      const h = i.pointerLockElement ? "release" : "acquire";
      throw new Error(`Failed to ${h} pointer lock.`);
    }
  }));
  async function d(v, f) {
    var h;
    if (!c.value)
      throw new Error("Pointer Lock API is not supported by your browser.");
    if (l.value = v instanceof Event ? v.currentTarget : null, p = v instanceof Event ? (h = unrefElement(r)) != null ? h : l.value : unrefElement(v), !p)
      throw new Error("Target element undefined.");
    return p.requestPointerLock(f ?? a), await until(u).toBe(p);
  }
  async function m() {
    return u.value ? (i.exitPointerLock(), await until(u).toBeNull(), !0) : !1;
  }
  return {
    isSupported: c,
    element: u,
    triggerElement: l,
    lock: d,
    unlock: m
  };
}
var SwipeDirection;
(function(r) {
  r.UP = "UP", r.RIGHT = "RIGHT", r.DOWN = "DOWN", r.LEFT = "LEFT", r.NONE = "NONE";
})(SwipeDirection || (SwipeDirection = {}));
function useSwipe(r, s = {}) {
  const {
    threshold: i = 50,
    onSwipe: a,
    onSwipeEnd: c,
    onSwipeStart: u,
    passive: l = !0,
    window: p = defaultWindow
  } = s, d = reactive({ x: 0, y: 0 }), m = reactive({ x: 0, y: 0 }), v = computed(() => d.x - m.x), f = computed(() => d.y - m.y), { max: h, abs: w } = Math, g = computed(() => h(w(v.value), w(f.value)) >= i), _ = ref(!1), y = computed(() => g.value ? w(v.value) > w(f.value) ? v.value > 0 ? SwipeDirection.LEFT : SwipeDirection.RIGHT : f.value > 0 ? SwipeDirection.UP : SwipeDirection.DOWN : SwipeDirection.NONE), b = (T) => [T.touches[0].clientX, T.touches[0].clientY], S = (T, O) => {
    d.x = T, d.y = O;
  }, P = (T, O) => {
    m.x = T, m.y = O;
  };
  let E;
  const C = checkPassiveEventSupport(p == null ? void 0 : p.document);
  l ? E = C ? { passive: !0 } : { capture: !1 } : E = C ? { passive: !1, capture: !0 } : { capture: !0 };
  const k = (T) => {
    _.value && (c == null || c(T, y.value)), _.value = !1;
  }, $ = [
    useEventListener(r, "touchstart", (T) => {
      E.capture && !E.passive && T.preventDefault();
      const [O, M] = b(T);
      S(O, M), P(O, M), u == null || u(T);
    }, E),
    useEventListener(r, "touchmove", (T) => {
      const [O, M] = b(T);
      P(O, M), !_.value && g.value && (_.value = !0), _.value && (a == null || a(T));
    }, E),
    useEventListener(r, "touchend", k, E),
    useEventListener(r, "touchcancel", k, E)
  ];
  return {
    isPassiveEventSupported: C,
    isSwiping: _,
    direction: y,
    coordsStart: d,
    coordsEnd: m,
    lengthX: v,
    lengthY: f,
    stop: () => $.forEach((T) => T())
  };
}
function checkPassiveEventSupport(r) {
  if (!r)
    return !1;
  let s = !1;
  const i = {
    get passive() {
      return s = !0, !1;
    }
  };
  return r.addEventListener("x", noop, i), r.removeEventListener("x", noop), s;
}
function usePointerSwipe(r, s = {}) {
  const i = resolveRef(r), {
    threshold: a = 50,
    onSwipe: c,
    onSwipeEnd: u,
    onSwipeStart: l
  } = s, p = reactive({ x: 0, y: 0 }), d = (k, $) => {
    p.x = k, p.y = $;
  }, m = reactive({ x: 0, y: 0 }), v = (k, $) => {
    m.x = k, m.y = $;
  }, f = computed(() => p.x - m.x), h = computed(() => p.y - m.y), { max: w, abs: g } = Math, _ = computed(() => w(g(f.value), g(h.value)) >= a), y = ref(!1), b = ref(!1), S = computed(() => _.value ? g(f.value) > g(h.value) ? f.value > 0 ? SwipeDirection.LEFT : SwipeDirection.RIGHT : h.value > 0 ? SwipeDirection.UP : SwipeDirection.DOWN : SwipeDirection.NONE), P = (k) => {
    var $, x, T;
    const O = k.buttons === 0, M = k.buttons === 1;
    return (T = (x = ($ = s.pointerTypes) == null ? void 0 : $.includes(k.pointerType)) != null ? x : O || M) != null ? T : !0;
  }, E = [
    useEventListener(r, "pointerdown", (k) => {
      var $, x;
      if (!P(k))
        return;
      b.value = !0, (x = ($ = i.value) == null ? void 0 : $.style) == null || x.setProperty("touch-action", "none");
      const T = k.target;
      T == null || T.setPointerCapture(k.pointerId);
      const { clientX: O, clientY: M } = k;
      d(O, M), v(O, M), l == null || l(k);
    }),
    useEventListener(r, "pointermove", (k) => {
      if (!P(k) || !b.value)
        return;
      const { clientX: $, clientY: x } = k;
      v($, x), !y.value && _.value && (y.value = !0), y.value && (c == null || c(k));
    }),
    useEventListener(r, "pointerup", (k) => {
      var $, x;
      P(k) && (y.value && (u == null || u(k, S.value)), b.value = !1, y.value = !1, (x = ($ = i.value) == null ? void 0 : $.style) == null || x.setProperty("touch-action", "initial"));
    })
  ], C = () => E.forEach((k) => k());
  return {
    isSwiping: readonly(y),
    direction: readonly(S),
    posStart: readonly(p),
    posEnd: readonly(m),
    distanceX: f,
    distanceY: h,
    stop: C
  };
}
function usePreferredColorScheme(r) {
  const s = useMediaQuery("(prefers-color-scheme: light)", r), i = useMediaQuery("(prefers-color-scheme: dark)", r);
  return computed(() => i.value ? "dark" : s.value ? "light" : "no-preference");
}
function usePreferredContrast(r) {
  const s = useMediaQuery("(prefers-contrast: more)", r), i = useMediaQuery("(prefers-contrast: less)", r), a = useMediaQuery("(prefers-contrast: custom)", r);
  return computed(() => s.value ? "more" : i.value ? "less" : a.value ? "custom" : "no-preference");
}
function usePreferredLanguages(r = {}) {
  const { window: s = defaultWindow } = r;
  if (!s)
    return ref(["en"]);
  const i = s.navigator, a = ref(i.languages);
  return useEventListener(s, "languagechange", () => {
    a.value = i.languages;
  }), a;
}
function usePreferredReducedMotion(r) {
  const s = useMediaQuery("(prefers-reduced-motion: reduce)", r);
  return computed(() => s.value ? "reduce" : "no-preference");
}
function usePrevious(r, s) {
  const i = shallowRef(s);
  return watch(resolveRef(r), (a, c) => {
    i.value = c;
  }, { flush: "sync" }), readonly(i);
}
const useScreenOrientation = (r = {}) => {
  const {
    window: s = defaultWindow
  } = r, i = useSupported(() => s && "screen" in s && "orientation" in s.screen), a = i.value ? s.screen.orientation : {}, c = ref(a.type), u = ref(a.angle || 0);
  return i.value && useEventListener(s, "orientationchange", () => {
    c.value = a.type, u.value = a.angle;
  }), {
    isSupported: i,
    orientation: c,
    angle: u,
    lockOrientation: (d) => i.value ? a.lock(d) : Promise.reject(new Error("Not supported")),
    unlockOrientation: () => {
      i.value && a.unlock();
    }
  };
}, topVarName = "--vueuse-safe-area-top", rightVarName = "--vueuse-safe-area-right", bottomVarName = "--vueuse-safe-area-bottom", leftVarName = "--vueuse-safe-area-left";
function useScreenSafeArea() {
  const r = ref(""), s = ref(""), i = ref(""), a = ref("");
  if (isClient) {
    const u = useCssVar(topVarName), l = useCssVar(rightVarName), p = useCssVar(bottomVarName), d = useCssVar(leftVarName);
    u.value = "env(safe-area-inset-top, 0px)", l.value = "env(safe-area-inset-right, 0px)", p.value = "env(safe-area-inset-bottom, 0px)", d.value = "env(safe-area-inset-left, 0px)", c(), useEventListener("resize", useDebounceFn(c));
  }
  function c() {
    r.value = getValue(topVarName), s.value = getValue(rightVarName), i.value = getValue(bottomVarName), a.value = getValue(leftVarName);
  }
  return {
    top: r,
    right: s,
    bottom: i,
    left: a,
    update: c
  };
}
function getValue(r) {
  return getComputedStyle(document.documentElement).getPropertyValue(r);
}
function useScriptTag(r, s = noop, i = {}) {
  const {
    immediate: a = !0,
    manual: c = !1,
    type: u = "text/javascript",
    async: l = !0,
    crossOrigin: p,
    referrerPolicy: d,
    noModule: m,
    defer: v,
    document: f = defaultDocument,
    attrs: h = {}
  } = i, w = ref(null);
  let g = null;
  const _ = (S) => new Promise((P, E) => {
    const C = (x) => (w.value = x, P(x), x);
    if (!f) {
      P(!1);
      return;
    }
    let k = !1, $ = f.querySelector(`script[src="${resolveUnref(r)}"]`);
    $ ? $.hasAttribute("data-loaded") && C($) : ($ = f.createElement("script"), $.type = u, $.async = l, $.src = resolveUnref(r), v && ($.defer = v), p && ($.crossOrigin = p), m && ($.noModule = m), d && ($.referrerPolicy = d), Object.entries(h).forEach(([x, T]) => $ == null ? void 0 : $.setAttribute(x, T)), k = !0), $.addEventListener("error", (x) => E(x)), $.addEventListener("abort", (x) => E(x)), $.addEventListener("load", () => {
      $.setAttribute("data-loaded", "true"), s($), C($);
    }), k && ($ = f.head.appendChild($)), S || C($);
  }), y = (S = !0) => (g || (g = _(S)), g), b = () => {
    if (!f)
      return;
    g = null, w.value && (w.value = null);
    const S = f.querySelector(`script[src="${resolveUnref(r)}"]`);
    S && f.head.removeChild(S);
  };
  return a && !c && tryOnMounted(y), c || tryOnUnmounted(b), { scriptTag: w, load: y, unload: b };
}
function checkOverflowScroll(r) {
  const s = window.getComputedStyle(r);
  if (s.overflowX === "scroll" || s.overflowY === "scroll")
    return !0;
  {
    const i = r.parentNode;
    return !i || i.tagName === "BODY" ? !1 : checkOverflowScroll(i);
  }
}
function preventDefault(r) {
  const s = r || window.event, i = s.target;
  return checkOverflowScroll(i) ? !1 : s.touches.length > 1 ? !0 : (s.preventDefault && s.preventDefault(), !1);
}
function useScrollLock(r, s = !1) {
  const i = ref(s);
  let a = null, c;
  watch(resolveRef(r), (p) => {
    if (p) {
      const d = p;
      c = d.style.overflow, i.value && (d.style.overflow = "hidden");
    }
  }, {
    immediate: !0
  });
  const u = () => {
    const p = resolveUnref(r);
    !p || i.value || (isIOS && (a = useEventListener(p, "touchmove", (d) => {
      preventDefault(d);
    }, { passive: !1 })), p.style.overflow = "hidden", i.value = !0);
  }, l = () => {
    const p = resolveUnref(r);
    !p || !i.value || (isIOS && (a == null || a()), p.style.overflow = c, i.value = !1);
  };
  return tryOnScopeDispose(l), computed({
    get() {
      return i.value;
    },
    set(p) {
      p ? u() : l();
    }
  });
}
function useSessionStorage(r, s, i = {}) {
  const { window: a = defaultWindow } = i;
  return useStorage(r, s, a == null ? void 0 : a.sessionStorage, i);
}
var __defProp$4 = Object.defineProperty, __getOwnPropSymbols$4 = Object.getOwnPropertySymbols, __hasOwnProp$4 = Object.prototype.hasOwnProperty, __propIsEnum$4 = Object.prototype.propertyIsEnumerable, __defNormalProp$4 = (r, s, i) => s in r ? __defProp$4(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$4 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$4.call(s, i) && __defNormalProp$4(r, i, s[i]);
  if (__getOwnPropSymbols$4)
    for (var i of __getOwnPropSymbols$4(s))
      __propIsEnum$4.call(s, i) && __defNormalProp$4(r, i, s[i]);
  return r;
};
function useShare(r = {}, s = {}) {
  const { navigator: i = defaultNavigator } = s, a = i, c = useSupported(() => a && "canShare" in a);
  return {
    isSupported: c,
    share: async (l = {}) => {
      if (c.value) {
        const p = __spreadValues$4(__spreadValues$4({}, resolveUnref(r)), resolveUnref(l));
        let d = !0;
        if (p.files && a.canShare && (d = a.canShare({ files: p.files })), d)
          return a.share(p);
      }
    }
  };
}
const defaultSortFn = (r, s) => r.sort(s), defaultCompare = (r, s) => r - s;
function useSorted(...r) {
  var s, i, a, c;
  const [u] = r;
  let l = defaultCompare, p = {};
  r.length === 2 ? typeof r[1] == "object" ? (p = r[1], l = (s = p.compareFn) != null ? s : defaultCompare) : l = (i = r[1]) != null ? i : defaultCompare : r.length > 2 && (l = (a = r[1]) != null ? a : defaultCompare, p = (c = r[2]) != null ? c : {});
  const {
    dirty: d = !1,
    sortFn: m = defaultSortFn
  } = p;
  return d ? (watchEffect(() => {
    const v = m(unref(u), l);
    isRef(u) ? u.value = v : u.splice(0, u.length, ...v);
  }), u) : computed(() => m([...unref(u)], l));
}
function useSpeechRecognition(r = {}) {
  const {
    interimResults: s = !0,
    continuous: i = !0,
    window: a = defaultWindow
  } = r, c = resolveRef(r.lang || "en-US"), u = ref(!1), l = ref(!1), p = ref(""), d = shallowRef(void 0), m = (_ = !u.value) => {
    u.value = _;
  }, v = () => {
    u.value = !0;
  }, f = () => {
    u.value = !1;
  }, h = a && (a.SpeechRecognition || a.webkitSpeechRecognition), w = useSupported(() => h);
  let g;
  return w.value && (g = new h(), g.continuous = i, g.interimResults = s, g.lang = unref(c), g.onstart = () => {
    l.value = !1;
  }, watch(c, (_) => {
    g && !u.value && (g.lang = _);
  }), g.onresult = (_) => {
    const y = Array.from(_.results).map((b) => (l.value = b.isFinal, b[0])).map((b) => b.transcript).join("");
    p.value = y, d.value = void 0;
  }, g.onerror = (_) => {
    d.value = _;
  }, g.onend = () => {
    u.value = !1, g.lang = unref(c);
  }, watch(u, () => {
    u.value ? g.start() : g.stop();
  })), tryOnScopeDispose(() => {
    u.value = !1;
  }), {
    isSupported: w,
    isListening: u,
    isFinal: l,
    recognition: g,
    result: p,
    error: d,
    toggle: m,
    start: v,
    stop: f
  };
}
function useSpeechSynthesis(r, s = {}) {
  const {
    pitch: i = 1,
    rate: a = 1,
    volume: c = 1,
    window: u = defaultWindow
  } = s, l = u && u.speechSynthesis, p = useSupported(() => l), d = ref(!1), m = ref("init"), v = resolveRef(r || ""), f = resolveRef(s.lang || "en-US"), h = shallowRef(void 0), w = (b = !d.value) => {
    d.value = b;
  }, g = (b) => {
    b.lang = unref(f), b.voice = unref(s.voice) || null, b.pitch = i, b.rate = a, b.volume = c, b.onstart = () => {
      d.value = !0, m.value = "play";
    }, b.onpause = () => {
      d.value = !1, m.value = "pause";
    }, b.onresume = () => {
      d.value = !0, m.value = "play";
    }, b.onend = () => {
      d.value = !1, m.value = "end";
    }, b.onerror = (S) => {
      h.value = S;
    };
  }, _ = computed(() => {
    d.value = !1, m.value = "init";
    const b = new SpeechSynthesisUtterance(v.value);
    return g(b), b;
  }), y = () => {
    l.cancel(), _ && l.speak(_.value);
  };
  return p.value && (g(_.value), watch(f, (b) => {
    _.value && !d.value && (_.value.lang = b);
  }), s.voice && watch(s.voice, () => {
    l.cancel();
  }), watch(d, () => {
    d.value ? l.resume() : l.pause();
  })), tryOnScopeDispose(() => {
    d.value = !1;
  }), {
    isSupported: p,
    isPlaying: d,
    status: m,
    utterance: _,
    error: h,
    toggle: w,
    speak: y
  };
}
function useStepper(r, s) {
  const i = ref(r), a = computed(() => Array.isArray(i.value) ? i.value : Object.keys(i.value)), c = ref(a.value.indexOf(s ?? a.value[0])), u = computed(() => v(c.value)), l = computed(() => c.value === 0), p = computed(() => c.value === a.value.length - 1), d = computed(() => a.value[c.value + 1]), m = computed(() => a.value[c.value - 1]);
  function v(C) {
    return Array.isArray(i.value) ? i.value[C] : i.value[a.value[C]];
  }
  function f(C) {
    if (a.value.includes(C))
      return v(a.value.indexOf(C));
  }
  function h(C) {
    a.value.includes(C) && (c.value = a.value.indexOf(C));
  }
  function w() {
    p.value || c.value++;
  }
  function g() {
    l.value || c.value--;
  }
  function _(C) {
    E(C) && h(C);
  }
  function y(C) {
    return a.value.indexOf(C) === c.value + 1;
  }
  function b(C) {
    return a.value.indexOf(C) === c.value - 1;
  }
  function S(C) {
    return a.value.indexOf(C) === c.value;
  }
  function P(C) {
    return c.value < a.value.indexOf(C);
  }
  function E(C) {
    return c.value > a.value.indexOf(C);
  }
  return {
    steps: i,
    stepNames: a,
    index: c,
    current: u,
    next: d,
    previous: m,
    isFirst: l,
    isLast: p,
    at: v,
    get: f,
    goTo: h,
    goToNext: w,
    goToPrevious: g,
    goBackTo: _,
    isNext: y,
    isPrevious: b,
    isCurrent: S,
    isBefore: P,
    isAfter: E
  };
}
function useStorageAsync(r, s, i, a = {}) {
  var c;
  const {
    flush: u = "pre",
    deep: l = !0,
    listenToStorageChanges: p = !0,
    writeDefaults: d = !0,
    shallow: m,
    window: v = defaultWindow,
    eventFilter: f,
    onError: h = (S) => {
      console.error(S);
    }
  } = a, w = resolveUnref(s), g = guessSerializerType(w), _ = (m ? shallowRef : ref)(s), y = (c = a.serializer) != null ? c : StorageSerializers[g];
  if (!i)
    try {
      i = getSSRHandler("getDefaultStorage", () => {
        var S;
        return (S = defaultWindow) == null ? void 0 : S.localStorage;
      })();
    } catch (S) {
      h(S);
    }
  async function b(S) {
    if (!(!i || S && S.key !== r))
      try {
        const P = S ? S.newValue : await i.getItem(r);
        P == null ? (_.value = w, d && w !== null && await i.setItem(r, await y.write(w))) : _.value = await y.read(P);
      } catch (P) {
        h(P);
      }
  }
  return b(), v && p && useEventListener(v, "storage", (S) => setTimeout(() => b(S), 0)), i && watchWithFilter(_, async () => {
    try {
      _.value == null ? await i.removeItem(r) : await i.setItem(r, await y.write(_.value));
    } catch (S) {
      h(S);
    }
  }, {
    flush: u,
    deep: l,
    eventFilter: f
  }), _;
}
let _id = 0;
function useStyleTag(r, s = {}) {
  const i = ref(!1), {
    document: a = defaultDocument,
    immediate: c = !0,
    manual: u = !1,
    id: l = `vueuse_styletag_${++_id}`
  } = s, p = ref(r);
  let d = () => {
  };
  const m = () => {
    if (!a)
      return;
    const f = a.getElementById(l) || a.createElement("style");
    f.isConnected || (f.type = "text/css", f.id = l, s.media && (f.media = s.media), a.head.appendChild(f)), !i.value && (d = watch(p, (h) => {
      f.textContent = h;
    }, { immediate: !0 }), i.value = !0);
  }, v = () => {
    !a || !i.value || (d(), a.head.removeChild(a.getElementById(l)), i.value = !1);
  };
  return c && !u && tryOnMounted(m), u || tryOnScopeDispose(v), {
    id: l,
    css: p,
    unload: v,
    load: m,
    isLoaded: readonly(i)
  };
}
function useTemplateRefsList() {
  const r = ref([]);
  return r.value.set = (s) => {
    s && r.value.push(s);
  }, onBeforeUpdate(() => {
    r.value.length = 0;
  }), r;
}
function useTextDirection(r = {}) {
  const {
    document: s = defaultDocument,
    selector: i = "html",
    observe: a = !1,
    initialValue: c = "ltr"
  } = r;
  function u() {
    var p, d;
    return (d = (p = s == null ? void 0 : s.querySelector(i)) == null ? void 0 : p.getAttribute("dir")) != null ? d : c;
  }
  const l = ref(u());
  return tryOnMounted(() => l.value = u()), a && s && useMutationObserver(s.querySelector(i), () => l.value = u(), { attributes: !0 }), computed({
    get() {
      return l.value;
    },
    set(p) {
      var d, m;
      l.value = p, s && (l.value ? (d = s.querySelector(i)) == null || d.setAttribute("dir", l.value) : (m = s.querySelector(i)) == null || m.removeAttribute("dir"));
    }
  });
}
function getRangesFromSelection(r) {
  var s;
  const i = (s = r.rangeCount) != null ? s : 0, a = new Array(i);
  for (let c = 0; c < i; c++) {
    const u = r.getRangeAt(c);
    a[c] = u;
  }
  return a;
}
function useTextSelection(r = {}) {
  const {
    window: s = defaultWindow
  } = r, i = ref(null), a = computed(() => {
    var p, d;
    return (d = (p = i.value) == null ? void 0 : p.toString()) != null ? d : "";
  }), c = computed(() => i.value ? getRangesFromSelection(i.value) : []), u = computed(() => c.value.map((p) => p.getBoundingClientRect()));
  function l() {
    i.value = null, s && (i.value = s.getSelection());
  }
  return s && useEventListener(s.document, "selectionchange", l), {
    text: a,
    rects: u,
    ranges: c,
    selection: i
  };
}
function useTextareaAutosize(r) {
  const s = ref(r == null ? void 0 : r.element), i = ref(r == null ? void 0 : r.input);
  function a() {
    var c, u;
    s.value && (s.value.style.height = "1px", s.value.style.height = `${(c = s.value) == null ? void 0 : c.scrollHeight}px`, (u = r == null ? void 0 : r.onResize) == null || u.call(r));
  }
  return watch([i, s], a, { immediate: !0 }), useResizeObserver(s, () => a()), r != null && r.watch && watch(r.watch, a, { immediate: !0, deep: !0 }), {
    textarea: s,
    input: i,
    triggerResize: a
  };
}
var __defProp$3 = Object.defineProperty, __defProps = Object.defineProperties, __getOwnPropDescs = Object.getOwnPropertyDescriptors, __getOwnPropSymbols$3 = Object.getOwnPropertySymbols, __hasOwnProp$3 = Object.prototype.hasOwnProperty, __propIsEnum$3 = Object.prototype.propertyIsEnumerable, __defNormalProp$3 = (r, s, i) => s in r ? __defProp$3(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$3 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$3.call(s, i) && __defNormalProp$3(r, i, s[i]);
  if (__getOwnPropSymbols$3)
    for (var i of __getOwnPropSymbols$3(s))
      __propIsEnum$3.call(s, i) && __defNormalProp$3(r, i, s[i]);
  return r;
}, __spreadProps = (r, s) => __defProps(r, __getOwnPropDescs(s));
function useThrottledRefHistory(r, s = {}) {
  const { throttle: i = 200, trailing: a = !0 } = s, c = throttleFilter(i, a), u = useRefHistory(r, __spreadProps(__spreadValues$3({}, s), { eventFilter: c }));
  return __spreadValues$3({}, u);
}
var __defProp$2 = Object.defineProperty, __getOwnPropSymbols$2 = Object.getOwnPropertySymbols, __hasOwnProp$2 = Object.prototype.hasOwnProperty, __propIsEnum$2 = Object.prototype.propertyIsEnumerable, __defNormalProp$2 = (r, s, i) => s in r ? __defProp$2(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$2 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$2.call(s, i) && __defNormalProp$2(r, i, s[i]);
  if (__getOwnPropSymbols$2)
    for (var i of __getOwnPropSymbols$2(s))
      __propIsEnum$2.call(s, i) && __defNormalProp$2(r, i, s[i]);
  return r;
}, __objRest = (r, s) => {
  var i = {};
  for (var a in r)
    __hasOwnProp$2.call(r, a) && s.indexOf(a) < 0 && (i[a] = r[a]);
  if (r != null && __getOwnPropSymbols$2)
    for (var a of __getOwnPropSymbols$2(r))
      s.indexOf(a) < 0 && __propIsEnum$2.call(r, a) && (i[a] = r[a]);
  return i;
};
const DEFAULT_UNITS = [
  { max: 6e4, value: 1e3, name: "second" },
  { max: 276e4, value: 6e4, name: "minute" },
  { max: 72e6, value: 36e5, name: "hour" },
  { max: 5184e5, value: 864e5, name: "day" },
  { max: 24192e5, value: 6048e5, name: "week" },
  { max: 28512e6, value: 2592e6, name: "month" },
  { max: 1 / 0, value: 31536e6, name: "year" }
], DEFAULT_MESSAGES = {
  justNow: "just now",
  past: (r) => r.match(/\d/) ? `${r} ago` : r,
  future: (r) => r.match(/\d/) ? `in ${r}` : r,
  month: (r, s) => r === 1 ? s ? "last month" : "next month" : `${r} month${r > 1 ? "s" : ""}`,
  year: (r, s) => r === 1 ? s ? "last year" : "next year" : `${r} year${r > 1 ? "s" : ""}`,
  day: (r, s) => r === 1 ? s ? "yesterday" : "tomorrow" : `${r} day${r > 1 ? "s" : ""}`,
  week: (r, s) => r === 1 ? s ? "last week" : "next week" : `${r} week${r > 1 ? "s" : ""}`,
  hour: (r) => `${r} hour${r > 1 ? "s" : ""}`,
  minute: (r) => `${r} minute${r > 1 ? "s" : ""}`,
  second: (r) => `${r} second${r > 1 ? "s" : ""}`,
  invalid: ""
}, DEFAULT_FORMATTER = (r) => r.toISOString().slice(0, 10);
function useTimeAgo(r, s = {}) {
  const {
    controls: i = !1,
    updateInterval: a = 3e4
  } = s, c = useNow({ interval: a, controls: !0 }), { now: u } = c, l = __objRest(c, ["now"]), p = computed(() => formatTimeAgo(new Date(resolveUnref(r)), s, unref(u.value)));
  return i ? __spreadValues$2({
    timeAgo: p
  }, l) : p;
}
function formatTimeAgo(r, s = {}, i = Date.now()) {
  var a;
  const {
    max: c,
    messages: u = DEFAULT_MESSAGES,
    fullDateFormatter: l = DEFAULT_FORMATTER,
    units: p = DEFAULT_UNITS,
    showSecond: d = !1,
    rounding: m = "round"
  } = s, v = typeof m == "number" ? (y) => +y.toFixed(m) : Math[m], f = +i - +r, h = Math.abs(f);
  function w(y, b) {
    return v(Math.abs(y) / b.value);
  }
  function g(y, b) {
    const S = w(y, b), P = y > 0, E = _(b.name, S, P);
    return _(P ? "past" : "future", E, P);
  }
  function _(y, b, S) {
    const P = u[y];
    return typeof P == "function" ? P(b, S) : P.replace("{0}", b.toString());
  }
  if (h < 6e4 && !d)
    return u.justNow;
  if (typeof c == "number" && h > c)
    return l(new Date(r));
  if (typeof c == "string") {
    const y = (a = p.find((b) => b.name === c)) == null ? void 0 : a.max;
    if (y && h > y)
      return l(new Date(r));
  }
  for (const [y, b] of p.entries()) {
    if (w(f, b) <= 0 && p[y - 1])
      return g(f, p[y - 1]);
    if (h < b.max)
      return g(f, b);
  }
  return u.invalid;
}
function useTimeoutPoll(r, s, i) {
  const { start: a } = useTimeoutFn(u, s), c = ref(!1);
  async function u() {
    c.value && (await r(), a());
  }
  function l() {
    c.value || (c.value = !0, u());
  }
  function p() {
    c.value = !1;
  }
  return i != null && i.immediate && l(), tryOnScopeDispose(p), {
    isActive: c,
    pause: p,
    resume: l
  };
}
var __defProp$1 = Object.defineProperty, __getOwnPropSymbols$1 = Object.getOwnPropertySymbols, __hasOwnProp$1 = Object.prototype.hasOwnProperty, __propIsEnum$1 = Object.prototype.propertyIsEnumerable, __defNormalProp$1 = (r, s, i) => s in r ? __defProp$1(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues$1 = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp$1.call(s, i) && __defNormalProp$1(r, i, s[i]);
  if (__getOwnPropSymbols$1)
    for (var i of __getOwnPropSymbols$1(s))
      __propIsEnum$1.call(s, i) && __defNormalProp$1(r, i, s[i]);
  return r;
};
function useTimestamp(r = {}) {
  const {
    controls: s = !1,
    offset: i = 0,
    immediate: a = !0,
    interval: c = "requestAnimationFrame",
    callback: u
  } = r, l = ref(timestamp() + i), p = () => l.value = timestamp() + i, d = u ? () => {
    p(), u(l.value);
  } : p, m = c === "requestAnimationFrame" ? useRafFn(d, { immediate: a }) : useIntervalFn(d, c, { immediate: a });
  return s ? __spreadValues$1({
    timestamp: l
  }, m) : l;
}
function useTitle(r = null, s = {}) {
  var i, a;
  const {
    document: c = defaultDocument
  } = s, u = resolveRef((i = r ?? (c == null ? void 0 : c.title)) != null ? i : null), l = r && isFunction(r);
  function p(d) {
    if (!("titleTemplate" in s))
      return d;
    const m = s.titleTemplate || "%s";
    return isFunction(m) ? m(d) : unref(m).replace(/%s/g, d);
  }
  return watch(u, (d, m) => {
    d !== m && c && (c.title = p(isString(d) ? d : ""));
  }, { immediate: !0 }), s.observe && !s.titleTemplate && c && !l && useMutationObserver((a = c.head) == null ? void 0 : a.querySelector("title"), () => {
    c && c.title !== u.value && (u.value = p(c.title));
  }, { childList: !0 }), u;
}
var __defProp = Object.defineProperty, __getOwnPropSymbols = Object.getOwnPropertySymbols, __hasOwnProp = Object.prototype.hasOwnProperty, __propIsEnum = Object.prototype.propertyIsEnumerable, __defNormalProp = (r, s, i) => s in r ? __defProp(r, s, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[s] = i, __spreadValues = (r, s) => {
  for (var i in s || (s = {}))
    __hasOwnProp.call(s, i) && __defNormalProp(r, i, s[i]);
  if (__getOwnPropSymbols)
    for (var i of __getOwnPropSymbols(s))
      __propIsEnum.call(s, i) && __defNormalProp(r, i, s[i]);
  return r;
};
const _TransitionPresets = {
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
}, TransitionPresets = __spreadValues({
  linear: identity
}, _TransitionPresets);
function createEasingFunction([r, s, i, a]) {
  const c = (v, f) => 1 - 3 * f + 3 * v, u = (v, f) => 3 * f - 6 * v, l = (v) => 3 * v, p = (v, f, h) => ((c(f, h) * v + u(f, h)) * v + l(f)) * v, d = (v, f, h) => 3 * c(f, h) * v * v + 2 * u(f, h) * v + l(f), m = (v) => {
    let f = v;
    for (let h = 0; h < 4; ++h) {
      const w = d(f, r, i);
      if (w === 0)
        return f;
      const g = p(f, r, i) - v;
      f -= g / w;
    }
    return f;
  };
  return (v) => r === s && i === a ? v : p(m(v), s, a);
}
function useTransition(r, s = {}) {
  const {
    delay: i = 0,
    disabled: a = !1,
    duration: c = 1e3,
    onFinished: u = noop,
    onStarted: l = noop,
    transition: p = identity
  } = s, d = computed(() => {
    const C = unref(p);
    return isFunction(C) ? C : createEasingFunction(C);
  }), m = computed(() => {
    const C = unref(r);
    return isNumber(C) ? C : C.map(unref);
  }), v = computed(() => isNumber(m.value) ? [m.value] : m.value), f = ref(v.value.slice(0));
  let h, w, g, _, y;
  const { resume: b, pause: S } = useRafFn(() => {
    const C = Date.now(), k = clamp(1 - (g - C) / h, 0, 1);
    f.value = y.map(($, x) => {
      var T;
      return $ + ((T = w[x]) != null ? T : 0) * d.value(k);
    }), k >= 1 && (S(), u());
  }, { immediate: !1 }), P = () => {
    S(), h = unref(c), w = f.value.map((C, k) => {
      var $, x;
      return (($ = v.value[k]) != null ? $ : 0) - ((x = f.value[k]) != null ? x : 0);
    }), y = f.value.slice(0), _ = Date.now(), g = _ + h, b(), l();
  }, E = useTimeoutFn(P, i, { immediate: !1 });
  return watch(v, () => {
    unref(a) || (unref(i) <= 0 ? P() : E.start());
  }, { deep: !0 }), watch(() => unref(a), (C) => {
    C && (f.value = v.value.slice(0), S());
  }), computed(() => {
    const C = unref(a) ? v : f;
    return isNumber(m.value) ? C.value[0] : C.value;
  });
}
function useUrlSearchParams(r = "history", s = {}) {
  const {
    initialValue: i = {},
    removeNullishValues: a = !0,
    removeFalsyValues: c = !1,
    write: u = !0,
    window: l = defaultWindow
  } = s;
  if (!l)
    return reactive(i);
  const p = reactive({});
  function d() {
    if (r === "history")
      return l.location.search || "";
    if (r === "hash") {
      const b = l.location.hash || "", S = b.indexOf("?");
      return S > 0 ? b.slice(S) : "";
    } else
      return (l.location.hash || "").replace(/^#/, "");
  }
  function m(b) {
    const S = b.toString();
    if (r === "history")
      return `${S ? `?${S}` : ""}${l.location.hash || ""}`;
    if (r === "hash-params")
      return `${l.location.search || ""}${S ? `#${S}` : ""}`;
    const P = l.location.hash || "#", E = P.indexOf("?");
    return E > 0 ? `${P.slice(0, E)}${S ? `?${S}` : ""}` : `${P}${S ? `?${S}` : ""}`;
  }
  function v() {
    return new URLSearchParams(d());
  }
  function f(b) {
    const S = new Set(Object.keys(p));
    for (const P of b.keys()) {
      const E = b.getAll(P);
      p[P] = E.length > 1 ? E : b.get(P) || "", S.delete(P);
    }
    Array.from(S).forEach((P) => delete p[P]);
  }
  const { pause: h, resume: w } = watchPausable(p, () => {
    const b = new URLSearchParams("");
    Object.keys(p).forEach((S) => {
      const P = p[S];
      Array.isArray(P) ? P.forEach((E) => b.append(S, E)) : a && P == null || c && !P ? b.delete(S) : b.set(S, P);
    }), g(b);
  }, { deep: !0 });
  function g(b, S) {
    h(), S && f(b), l.history.replaceState(l.history.state, l.document.title, l.location.pathname + m(b)), w();
  }
  function _() {
    u && g(v(), !0);
  }
  useEventListener(l, "popstate", _, !1), r !== "history" && useEventListener(l, "hashchange", _, !1);
  const y = v();
  return y.keys().next().value ? f(y) : Object.assign(p, i), p;
}
function useUserMedia(r = {}) {
  var s, i;
  const a = ref((s = r.enabled) != null ? s : !1), c = ref((i = r.autoSwitch) != null ? i : !0), u = ref(r.videoDeviceId), l = ref(r.audioDeviceId), { navigator: p = defaultNavigator } = r, d = useSupported(() => {
    var y;
    return (y = p == null ? void 0 : p.mediaDevices) == null ? void 0 : y.getUserMedia;
  }), m = shallowRef();
  function v(y) {
    return y.value === "none" || y.value === !1 ? !1 : y.value == null ? !0 : {
      deviceId: y.value
    };
  }
  async function f() {
    if (!(!d.value || m.value))
      return m.value = await p.mediaDevices.getUserMedia({
        video: v(u),
        audio: v(l)
      }), m.value;
  }
  async function h() {
    var y;
    (y = m.value) == null || y.getTracks().forEach((b) => b.stop()), m.value = void 0;
  }
  function w() {
    h(), a.value = !1;
  }
  async function g() {
    return await f(), m.value && (a.value = !0), m.value;
  }
  async function _() {
    return h(), await g();
  }
  return watch(a, (y) => {
    y ? f() : h();
  }, { immediate: !0 }), watch([u, l], () => {
    c.value && m.value && _();
  }, { immediate: !0 }), {
    isSupported: d,
    stream: m,
    start: g,
    stop: w,
    restart: _,
    videoDeviceId: u,
    audioDeviceId: l,
    enabled: a,
    autoSwitch: c
  };
}
function useVModel(r, s, i, a = {}) {
  var c, u, l, p, d;
  const {
    clone: m = !1,
    passive: v = !1,
    eventName: f,
    deep: h = !1,
    defaultValue: w
  } = a, g = getCurrentInstance(), _ = i || (g == null ? void 0 : g.emit) || ((c = g == null ? void 0 : g.$emit) == null ? void 0 : c.bind(g)) || ((l = (u = g == null ? void 0 : g.proxy) == null ? void 0 : u.$emit) == null ? void 0 : l.bind(g == null ? void 0 : g.proxy));
  let y = f;
  if (!s)
    if (isVue2) {
      const P = (d = (p = g == null ? void 0 : g.proxy) == null ? void 0 : p.$options) == null ? void 0 : d.model;
      s = (P == null ? void 0 : P.value) || "value", f || (y = (P == null ? void 0 : P.event) || "input");
    } else
      s = "modelValue";
  y = f || y || `update:${s.toString()}`;
  const b = (P) => m ? isFunction(m) ? m(P) : cloneFnJSON(P) : P, S = () => isDef(r[s]) ? b(r[s]) : w;
  if (v) {
    const P = S(), E = ref(P);
    return watch(() => r[s], (C) => E.value = b(C)), watch(E, (C) => {
      (C !== r[s] || h) && _(y, C);
    }, { deep: h }), E;
  } else
    return computed({
      get() {
        return S();
      },
      set(P) {
        _(y, P);
      }
    });
}
function useVModels(r, s, i = {}) {
  const a = {};
  for (const c in r)
    a[c] = useVModel(r, c, s, i);
  return a;
}
function useVibrate(r) {
  const {
    pattern: s = [],
    interval: i = 0,
    navigator: a = defaultNavigator
  } = r || {}, c = useSupported(() => typeof a < "u" && "vibrate" in a), u = resolveRef(s);
  let l;
  const p = (m = u.value) => {
    c.value && a.vibrate(m);
  }, d = () => {
    c.value && a.vibrate(0), l == null || l.pause();
  };
  return i > 0 && (l = useIntervalFn(p, i, {
    immediate: !1,
    immediateCallback: !1
  })), {
    isSupported: c,
    pattern: s,
    intervalControls: l,
    vibrate: p,
    stop: d
  };
}
function useVirtualList(r, s) {
  const { containerStyle: i, wrapperProps: a, scrollTo: c, calculateRange: u, currentList: l, containerRef: p } = "itemHeight" in s ? useVerticalVirtualList(s, r) : useHorizontalVirtualList(s, r);
  return {
    list: l,
    scrollTo: c,
    containerProps: {
      ref: p,
      onScroll: () => {
        u();
      },
      style: i
    },
    wrapperProps: a
  };
}
function useVirtualListResources(r) {
  const s = ref(null), i = useElementSize(s), a = ref([]), c = shallowRef(r);
  return { state: ref({ start: 0, end: 10 }), source: c, currentList: a, size: i, containerRef: s };
}
function createGetViewCapacity(r, s, i) {
  return (a) => {
    if (typeof i == "number")
      return Math.ceil(a / i);
    const { start: c = 0 } = r.value;
    let u = 0, l = 0;
    for (let p = c; p < s.value.length; p++) {
      const d = i(p);
      if (u += d, l = p, u > a)
        break;
    }
    return l - c;
  };
}
function createGetOffset(r, s) {
  return (i) => {
    if (typeof s == "number")
      return Math.floor(i / s) + 1;
    let a = 0, c = 0;
    for (let u = 0; u < r.value.length; u++) {
      const l = s(u);
      if (a += l, a >= i) {
        c = u;
        break;
      }
    }
    return c + 1;
  };
}
function createCalculateRange(r, s, i, a, { containerRef: c, state: u, currentList: l, source: p }) {
  return () => {
    const d = c.value;
    if (d) {
      const m = i(r === "vertical" ? d.scrollTop : d.scrollLeft), v = a(r === "vertical" ? d.clientHeight : d.clientWidth), f = m - s, h = m + v + s;
      u.value = {
        start: f < 0 ? 0 : f,
        end: h > p.value.length ? p.value.length : h
      }, l.value = p.value.slice(u.value.start, u.value.end).map((w, g) => ({
        data: w,
        index: g + u.value.start
      }));
    }
  };
}
function createGetDistance(r, s) {
  return (i) => typeof r == "number" ? i * r : s.value.slice(0, i).reduce((c, u, l) => c + r(l), 0);
}
function useWatchForSizes(r, s, i) {
  watch([r.width, r.height, s], () => {
    i();
  });
}
function createComputedTotalSize(r, s) {
  return computed(() => typeof r == "number" ? s.value.length * r : s.value.reduce((i, a, c) => i + r(c), 0));
}
const scrollToDictionaryForElementScrollKey = {
  horizontal: "scrollLeft",
  vertical: "scrollTop"
};
function createScrollTo(r, s, i, a) {
  return (c) => {
    a.value && (a.value[scrollToDictionaryForElementScrollKey[r]] = i(c), s());
  };
}
function useHorizontalVirtualList(r, s) {
  const i = useVirtualListResources(s), { state: a, source: c, currentList: u, size: l, containerRef: p } = i, d = { overflowX: "auto" }, { itemWidth: m, overscan: v = 5 } = r, f = createGetViewCapacity(a, c, m), h = createGetOffset(c, m), w = createCalculateRange("horizontal", v, h, f, i), g = createGetDistance(m, c), _ = computed(() => g(a.value.start)), y = createComputedTotalSize(m, c);
  useWatchForSizes(l, s, w);
  const b = createScrollTo("horizontal", w, g, p), S = computed(() => ({
    style: {
      height: "100%",
      width: `${y.value - _.value}px`,
      marginLeft: `${_.value}px`,
      display: "flex"
    }
  }));
  return {
    scrollTo: b,
    calculateRange: w,
    wrapperProps: S,
    containerStyle: d,
    currentList: u,
    containerRef: p
  };
}
function useVerticalVirtualList(r, s) {
  const i = useVirtualListResources(s), { state: a, source: c, currentList: u, size: l, containerRef: p } = i, d = { overflowY: "auto" }, { itemHeight: m, overscan: v = 5 } = r, f = createGetViewCapacity(a, c, m), h = createGetOffset(c, m), w = createCalculateRange("vertical", v, h, f, i), g = createGetDistance(m, c), _ = computed(() => g(a.value.start)), y = createComputedTotalSize(m, c);
  useWatchForSizes(l, s, w);
  const b = createScrollTo("vertical", w, g, p), S = computed(() => ({
    style: {
      width: "100%",
      height: `${y.value - _.value}px`,
      marginTop: `${_.value}px`
    }
  }));
  return {
    calculateRange: w,
    scrollTo: b,
    containerStyle: d,
    wrapperProps: S,
    currentList: u,
    containerRef: p
  };
}
const useWakeLock = (r = {}) => {
  const {
    navigator: s = defaultNavigator,
    document: i = defaultDocument
  } = r;
  let a;
  const c = useSupported(() => s && "wakeLock" in s), u = ref(!1);
  async function l() {
    !c.value || !a || (i && i.visibilityState === "visible" && (a = await s.wakeLock.request("screen")), u.value = !a.released);
  }
  i && useEventListener(i, "visibilitychange", l, { passive: !0 });
  async function p(m) {
    c.value && (a = await s.wakeLock.request(m), u.value = !a.released);
  }
  async function d() {
    !c.value || !a || (await a.release(), u.value = !a.released, a = null);
  }
  return {
    isSupported: c,
    isActive: u,
    request: p,
    release: d
  };
}, useWebNotification = (r = {}) => {
  const {
    window: s = defaultWindow
  } = r, i = useSupported(() => !!s && "Notification" in s), a = ref(null), c = async () => {
    i.value && "permission" in Notification && Notification.permission !== "denied" && await Notification.requestPermission();
  }, u = createEventHook(), l = createEventHook(), p = createEventHook(), d = createEventHook(), m = async (f) => {
    if (!i.value)
      return;
    await c();
    const h = Object.assign({}, r, f);
    return a.value = new Notification(h.title || "", h), a.value.onclick = (w) => u.trigger(w), a.value.onshow = (w) => l.trigger(w), a.value.onerror = (w) => p.trigger(w), a.value.onclose = (w) => d.trigger(w), a.value;
  }, v = () => {
    a.value && a.value.close(), a.value = null;
  };
  if (tryOnMounted(async () => {
    i.value && await c();
  }), tryOnScopeDispose(v), i.value && s) {
    const f = s.document;
    useEventListener(f, "visibilitychange", (h) => {
      h.preventDefault(), f.visibilityState === "visible" && v();
    });
  }
  return {
    isSupported: i,
    notification: a,
    show: m,
    close: v,
    onClick: u,
    onShow: l,
    onError: p,
    onClose: d
  };
}, DEFAULT_PING_MESSAGE = "ping";
function resolveNestedOptions(r) {
  return r === !0 ? {} : r;
}
function useWebSocket(r, s = {}) {
  const {
    onConnected: i,
    onDisconnected: a,
    onError: c,
    onMessage: u,
    immediate: l = !0,
    autoClose: p = !0,
    protocols: d = []
  } = s, m = ref(null), v = ref("CLOSED"), f = ref(), h = resolveRef(r);
  let w, g, _ = !1, y = 0, b = [], S;
  const P = (T = 1e3, O) => {
    f.value && (_ = !0, w == null || w(), f.value.close(T, O));
  }, E = () => {
    if (b.length && f.value && v.value === "OPEN") {
      for (const T of b)
        f.value.send(T);
      b = [];
    }
  }, C = () => {
    clearTimeout(S), S = void 0;
  }, k = (T, O = !0) => !f.value || v.value !== "OPEN" ? (O && b.push(T), !1) : (E(), f.value.send(T), !0), $ = () => {
    if (_ || typeof h.value > "u")
      return;
    const T = new WebSocket(h.value, d);
    f.value = T, v.value = "CONNECTING", T.onopen = () => {
      v.value = "OPEN", i == null || i(T), g == null || g(), E();
    }, T.onclose = (O) => {
      if (v.value = "CLOSED", f.value = void 0, a == null || a(T, O), !_ && s.autoReconnect) {
        const {
          retries: M = -1,
          delay: D = 1e3,
          onFailed: j
        } = resolveNestedOptions(s.autoReconnect);
        y += 1, typeof M == "number" && (M < 0 || y < M) || typeof M == "function" && M() ? setTimeout($, D) : j == null || j();
      }
    }, T.onerror = (O) => {
      c == null || c(T, O);
    }, T.onmessage = (O) => {
      if (s.heartbeat) {
        C();
        const {
          message: M = DEFAULT_PING_MESSAGE
        } = resolveNestedOptions(s.heartbeat);
        if (O.data === M)
          return;
      }
      m.value = O.data, u == null || u(T, O);
    };
  };
  if (s.heartbeat) {
    const {
      message: T = DEFAULT_PING_MESSAGE,
      interval: O = 1e3,
      pongTimeout: M = 1e3
    } = resolveNestedOptions(s.heartbeat), { pause: D, resume: j } = useIntervalFn(() => {
      k(T, !1), S == null && (S = setTimeout(() => {
        P();
      }, M));
    }, O, { immediate: !1 });
    w = D, g = j;
  }
  p && (useEventListener(window, "beforeunload", () => P()), tryOnScopeDispose(P));
  const x = () => {
    P(), _ = !1, y = 0, $();
  };
  return l && watch(h, x, { immediate: !0 }), {
    data: m,
    status: v,
    close: P,
    send: k,
    open: x,
    ws: f
  };
}
function useWebWorker(r, s, i) {
  const {
    window: a = defaultWindow
  } = i ?? {}, c = ref(null), u = shallowRef(), l = function(m) {
    u.value && u.value.postMessage(m);
  }, p = function() {
    u.value && u.value.terminate();
  };
  return a && (isString(r) ? u.value = new Worker(r, s) : isFunction(r) ? u.value = r() : u.value = r, u.value.onmessage = (d) => {
    c.value = d.data;
  }, tryOnScopeDispose(() => {
    u.value && u.value.terminate();
  })), {
    data: c,
    post: l,
    terminate: p,
    worker: u
  };
}
const jobRunner = (r) => (s) => {
  const i = s.data[0];
  return Promise.resolve(r.apply(void 0, i)).then((a) => {
    postMessage(["SUCCESS", a]);
  }).catch((a) => {
    postMessage(["ERROR", a]);
  });
}, depsParser = (r) => r.length === 0 ? "" : `importScripts(${r.map((i) => `'${i}'`).toString()})`, createWorkerBlobUrl = (r, s) => {
  const i = `${depsParser(s)}; onmessage=(${jobRunner})(${r})`, a = new Blob([i], { type: "text/javascript" });
  return URL.createObjectURL(a);
}, useWebWorkerFn = (r, s = {}) => {
  const {
    dependencies: i = [],
    timeout: a,
    window: c = defaultWindow
  } = s, u = ref(), l = ref("PENDING"), p = ref({}), d = ref(), m = (w = "PENDING") => {
    u.value && u.value._url && c && (u.value.terminate(), URL.revokeObjectURL(u.value._url), p.value = {}, u.value = void 0, c.clearTimeout(d.value), l.value = w);
  };
  m(), tryOnScopeDispose(m);
  const v = () => {
    const w = createWorkerBlobUrl(r, i), g = new Worker(w);
    return g._url = w, g.onmessage = (_) => {
      const { resolve: y = () => {
      }, reject: b = () => {
      } } = p.value, [S, P] = _.data;
      switch (S) {
        case "SUCCESS":
          y(P), m(S);
          break;
        default:
          b(P), m("ERROR");
          break;
      }
    }, g.onerror = (_) => {
      const { reject: y = () => {
      } } = p.value;
      y(_), m("ERROR");
    }, a && (d.value = setTimeout(() => m("TIMEOUT_EXPIRED"), a)), g;
  }, f = (...w) => new Promise((g, _) => {
    p.value = {
      resolve: g,
      reject: _
    }, u.value && u.value.postMessage([[...w]]), l.value = "RUNNING";
  });
  return {
    workerFn: (...w) => l.value === "RUNNING" ? (console.error("[useWebWorkerFn] You can only run one instance of the worker at a time."), Promise.reject()) : (u.value = v(), f(...w)),
    workerStatus: l,
    workerTerminate: m
  };
};
function useWindowFocus({ window: r = defaultWindow } = {}) {
  if (!r)
    return ref(!1);
  const s = ref(r.document.hasFocus());
  return useEventListener(r, "blur", () => {
    s.value = !1;
  }), useEventListener(r, "focus", () => {
    s.value = !0;
  }), s;
}
function useWindowScroll({ window: r = defaultWindow } = {}) {
  if (!r)
    return {
      x: ref(0),
      y: ref(0)
    };
  const s = ref(r.pageXOffset), i = ref(r.pageYOffset);
  return useEventListener(r, "scroll", () => {
    s.value = r.pageXOffset, i.value = r.pageYOffset;
  }, {
    capture: !1,
    passive: !0
  }), { x: s, y: i };
}
function useWindowSize(r = {}) {
  const {
    window: s = defaultWindow,
    initialWidth: i = 1 / 0,
    initialHeight: a = 1 / 0,
    listenOrientation: c = !0,
    includeScrollbar: u = !0
  } = r, l = ref(i), p = ref(a), d = () => {
    s && (u ? (l.value = s.innerWidth, p.value = s.innerHeight) : (l.value = s.document.documentElement.clientWidth, p.value = s.document.documentElement.clientHeight));
  };
  return d(), tryOnMounted(d), useEventListener("resize", d, { passive: !0 }), c && useEventListener("orientationchange", d, { passive: !0 }), { width: l, height: p };
}
var commonjsGlobal = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function getDefaultExportFromCjs(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
function getDefaultExportFromNamespaceIfPresent(r) {
  return r && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
function getDefaultExportFromNamespaceIfNotNamed(r) {
  return r && Object.prototype.hasOwnProperty.call(r, "default") && Object.keys(r).length === 1 ? r.default : r;
}
function getAugmentedNamespace(r) {
  if (r.__esModule)
    return r;
  var s = r.default;
  if (typeof s == "function") {
    var i = function a() {
      if (this instanceof a) {
        var c = [null];
        c.push.apply(c, arguments);
        var u = Function.bind.apply(s, c);
        return new u();
      }
      return s.apply(this, arguments);
    };
    i.prototype = s.prototype;
  } else
    i = {};
  return Object.defineProperty(i, "__esModule", { value: !0 }), Object.keys(r).forEach(function(a) {
    var c = Object.getOwnPropertyDescriptor(r, a);
    Object.defineProperty(i, a, c.get ? c : {
      enumerable: !0,
      get: function() {
        return r[a];
      }
    });
  }), i;
}
var lib = {}, balancedMatch = function(r, s, i) {
  for (var a = 0, c = {}, u = 0; u < i.length; u++)
    if (r == i.substr(u, r.length))
      "start" in c || (c.start = u), a++;
    else if (s == i.substr(u, s.length) && "start" in c && (a--, !a))
      return c.end = u, c.pre = i.substr(0, c.start), c.body = c.end - c.start > 1 ? i.substring(c.start + r.length, c.end) : "", c.post = i.slice(c.end + s.length), c;
}, cloneExports = {}, clone$2 = {
  get exports() {
    return cloneExports;
  },
  set exports(r) {
    cloneExports = r;
  }
};
(function(r) {
  var s = function() {
    "use strict";
    function i(d, m, v, f) {
      var h;
      typeof m == "object" && (v = m.depth, f = m.prototype, h = m.filter, m = m.circular);
      var w = [], g = [], _ = typeof Buffer < "u";
      typeof m > "u" && (m = !0), typeof v > "u" && (v = 1 / 0);
      function y(b, S) {
        if (b === null)
          return null;
        if (S == 0)
          return b;
        var P, E;
        if (typeof b != "object")
          return b;
        if (i.__isArray(b))
          P = [];
        else if (i.__isRegExp(b))
          P = new RegExp(b.source, p(b)), b.lastIndex && (P.lastIndex = b.lastIndex);
        else if (i.__isDate(b))
          P = new Date(b.getTime());
        else {
          if (_ && Buffer.isBuffer(b))
            return Buffer.allocUnsafe ? P = Buffer.allocUnsafe(b.length) : P = new Buffer(b.length), b.copy(P), P;
          typeof f > "u" ? (E = Object.getPrototypeOf(b), P = Object.create(E)) : (P = Object.create(f), E = f);
        }
        if (m) {
          var C = w.indexOf(b);
          if (C != -1)
            return g[C];
          w.push(b), g.push(P);
        }
        for (var k in b) {
          var $;
          E && ($ = Object.getOwnPropertyDescriptor(E, k)), !($ && $.set == null) && (P[k] = y(b[k], S - 1));
        }
        return P;
      }
      return y(d, v);
    }
    i.clonePrototype = function(m) {
      if (m === null)
        return null;
      var v = function() {
      };
      return v.prototype = m, new v();
    };
    function a(d) {
      return Object.prototype.toString.call(d);
    }
    i.__objToStr = a;
    function c(d) {
      return typeof d == "object" && a(d) === "[object Date]";
    }
    i.__isDate = c;
    function u(d) {
      return typeof d == "object" && a(d) === "[object Array]";
    }
    i.__isArray = u;
    function l(d) {
      return typeof d == "object" && a(d) === "[object RegExp]";
    }
    i.__isRegExp = l;
    function p(d) {
      var m = "";
      return d.global && (m += "g"), d.ignoreCase && (m += "i"), d.multiline && (m += "m"), m;
    }
    return i.__getRegExpFlags = p, i;
  }();
  r.exports && (r.exports = s);
})(clone$2);
const clone_1 = cloneExports;
var conversionsExports = {}, conversions$2 = {
  get exports() {
    return conversionsExports;
  },
  set exports(r) {
    conversionsExports = r;
  }
}, colorName = {
  aliceblue: [240, 248, 255],
  antiquewhite: [250, 235, 215],
  aqua: [0, 255, 255],
  aquamarine: [127, 255, 212],
  azure: [240, 255, 255],
  beige: [245, 245, 220],
  bisque: [255, 228, 196],
  black: [0, 0, 0],
  blanchedalmond: [255, 235, 205],
  blue: [0, 0, 255],
  blueviolet: [138, 43, 226],
  brown: [165, 42, 42],
  burlywood: [222, 184, 135],
  cadetblue: [95, 158, 160],
  chartreuse: [127, 255, 0],
  chocolate: [210, 105, 30],
  coral: [255, 127, 80],
  cornflowerblue: [100, 149, 237],
  cornsilk: [255, 248, 220],
  crimson: [220, 20, 60],
  cyan: [0, 255, 255],
  darkblue: [0, 0, 139],
  darkcyan: [0, 139, 139],
  darkgoldenrod: [184, 134, 11],
  darkgray: [169, 169, 169],
  darkgreen: [0, 100, 0],
  darkgrey: [169, 169, 169],
  darkkhaki: [189, 183, 107],
  darkmagenta: [139, 0, 139],
  darkolivegreen: [85, 107, 47],
  darkorange: [255, 140, 0],
  darkorchid: [153, 50, 204],
  darkred: [139, 0, 0],
  darksalmon: [233, 150, 122],
  darkseagreen: [143, 188, 143],
  darkslateblue: [72, 61, 139],
  darkslategray: [47, 79, 79],
  darkslategrey: [47, 79, 79],
  darkturquoise: [0, 206, 209],
  darkviolet: [148, 0, 211],
  deeppink: [255, 20, 147],
  deepskyblue: [0, 191, 255],
  dimgray: [105, 105, 105],
  dimgrey: [105, 105, 105],
  dodgerblue: [30, 144, 255],
  firebrick: [178, 34, 34],
  floralwhite: [255, 250, 240],
  forestgreen: [34, 139, 34],
  fuchsia: [255, 0, 255],
  gainsboro: [220, 220, 220],
  ghostwhite: [248, 248, 255],
  gold: [255, 215, 0],
  goldenrod: [218, 165, 32],
  gray: [128, 128, 128],
  green: [0, 128, 0],
  greenyellow: [173, 255, 47],
  grey: [128, 128, 128],
  honeydew: [240, 255, 240],
  hotpink: [255, 105, 180],
  indianred: [205, 92, 92],
  indigo: [75, 0, 130],
  ivory: [255, 255, 240],
  khaki: [240, 230, 140],
  lavender: [230, 230, 250],
  lavenderblush: [255, 240, 245],
  lawngreen: [124, 252, 0],
  lemonchiffon: [255, 250, 205],
  lightblue: [173, 216, 230],
  lightcoral: [240, 128, 128],
  lightcyan: [224, 255, 255],
  lightgoldenrodyellow: [250, 250, 210],
  lightgray: [211, 211, 211],
  lightgreen: [144, 238, 144],
  lightgrey: [211, 211, 211],
  lightpink: [255, 182, 193],
  lightsalmon: [255, 160, 122],
  lightseagreen: [32, 178, 170],
  lightskyblue: [135, 206, 250],
  lightslategray: [119, 136, 153],
  lightslategrey: [119, 136, 153],
  lightsteelblue: [176, 196, 222],
  lightyellow: [255, 255, 224],
  lime: [0, 255, 0],
  limegreen: [50, 205, 50],
  linen: [250, 240, 230],
  magenta: [255, 0, 255],
  maroon: [128, 0, 0],
  mediumaquamarine: [102, 205, 170],
  mediumblue: [0, 0, 205],
  mediumorchid: [186, 85, 211],
  mediumpurple: [147, 112, 219],
  mediumseagreen: [60, 179, 113],
  mediumslateblue: [123, 104, 238],
  mediumspringgreen: [0, 250, 154],
  mediumturquoise: [72, 209, 204],
  mediumvioletred: [199, 21, 133],
  midnightblue: [25, 25, 112],
  mintcream: [245, 255, 250],
  mistyrose: [255, 228, 225],
  moccasin: [255, 228, 181],
  navajowhite: [255, 222, 173],
  navy: [0, 0, 128],
  oldlace: [253, 245, 230],
  olive: [128, 128, 0],
  olivedrab: [107, 142, 35],
  orange: [255, 165, 0],
  orangered: [255, 69, 0],
  orchid: [218, 112, 214],
  palegoldenrod: [238, 232, 170],
  palegreen: [152, 251, 152],
  paleturquoise: [175, 238, 238],
  palevioletred: [219, 112, 147],
  papayawhip: [255, 239, 213],
  peachpuff: [255, 218, 185],
  peru: [205, 133, 63],
  pink: [255, 192, 203],
  plum: [221, 160, 221],
  powderblue: [176, 224, 230],
  purple: [128, 0, 128],
  rebeccapurple: [102, 51, 153],
  red: [255, 0, 0],
  rosybrown: [188, 143, 143],
  royalblue: [65, 105, 225],
  saddlebrown: [139, 69, 19],
  salmon: [250, 128, 114],
  sandybrown: [244, 164, 96],
  seagreen: [46, 139, 87],
  seashell: [255, 245, 238],
  sienna: [160, 82, 45],
  silver: [192, 192, 192],
  skyblue: [135, 206, 235],
  slateblue: [106, 90, 205],
  slategray: [112, 128, 144],
  slategrey: [112, 128, 144],
  snow: [255, 250, 250],
  springgreen: [0, 255, 127],
  steelblue: [70, 130, 180],
  tan: [210, 180, 140],
  teal: [0, 128, 128],
  thistle: [216, 191, 216],
  tomato: [255, 99, 71],
  turquoise: [64, 224, 208],
  violet: [238, 130, 238],
  wheat: [245, 222, 179],
  white: [255, 255, 255],
  whitesmoke: [245, 245, 245],
  yellow: [255, 255, 0],
  yellowgreen: [154, 205, 50]
}, cssKeywords = colorName, reverseKeywords = {};
for (var key in cssKeywords)
  cssKeywords.hasOwnProperty(key) && (reverseKeywords[cssKeywords[key]] = key);
var convert$4 = conversions$2.exports = {
  rgb: { channels: 3, labels: "rgb" },
  hsl: { channels: 3, labels: "hsl" },
  hsv: { channels: 3, labels: "hsv" },
  hwb: { channels: 3, labels: "hwb" },
  cmyk: { channels: 4, labels: "cmyk" },
  xyz: { channels: 3, labels: "xyz" },
  lab: { channels: 3, labels: "lab" },
  lch: { channels: 3, labels: "lch" },
  hex: { channels: 1, labels: ["hex"] },
  keyword: { channels: 1, labels: ["keyword"] },
  ansi16: { channels: 1, labels: ["ansi16"] },
  ansi256: { channels: 1, labels: ["ansi256"] },
  hcg: { channels: 3, labels: ["h", "c", "g"] },
  apple: { channels: 3, labels: ["r16", "g16", "b16"] },
  gray: { channels: 1, labels: ["gray"] }
};
for (var model in convert$4)
  if (convert$4.hasOwnProperty(model)) {
    if (!("channels" in convert$4[model]))
      throw new Error("missing channels property: " + model);
    if (!("labels" in convert$4[model]))
      throw new Error("missing channel labels property: " + model);
    if (convert$4[model].labels.length !== convert$4[model].channels)
      throw new Error("channel and label counts mismatch: " + model);
    var channels = convert$4[model].channels, labels = convert$4[model].labels;
    delete convert$4[model].channels, delete convert$4[model].labels, Object.defineProperty(convert$4[model], "channels", { value: channels }), Object.defineProperty(convert$4[model], "labels", { value: labels });
  }
convert$4.rgb.hsl = function(r) {
  var s = r[0] / 255, i = r[1] / 255, a = r[2] / 255, c = Math.min(s, i, a), u = Math.max(s, i, a), l = u - c, p, d, m;
  return u === c ? p = 0 : s === u ? p = (i - a) / l : i === u ? p = 2 + (a - s) / l : a === u && (p = 4 + (s - i) / l), p = Math.min(p * 60, 360), p < 0 && (p += 360), m = (c + u) / 2, u === c ? d = 0 : m <= 0.5 ? d = l / (u + c) : d = l / (2 - u - c), [p, d * 100, m * 100];
};
convert$4.rgb.hsv = function(r) {
  var s, i, a, c, u, l = r[0] / 255, p = r[1] / 255, d = r[2] / 255, m = Math.max(l, p, d), v = m - Math.min(l, p, d), f = function(h) {
    return (m - h) / 6 / v + 1 / 2;
  };
  return v === 0 ? c = u = 0 : (u = v / m, s = f(l), i = f(p), a = f(d), l === m ? c = a - i : p === m ? c = 1 / 3 + s - a : d === m && (c = 2 / 3 + i - s), c < 0 ? c += 1 : c > 1 && (c -= 1)), [
    c * 360,
    u * 100,
    m * 100
  ];
};
convert$4.rgb.hwb = function(r) {
  var s = r[0], i = r[1], a = r[2], c = convert$4.rgb.hsl(r)[0], u = 1 / 255 * Math.min(s, Math.min(i, a));
  return a = 1 - 1 / 255 * Math.max(s, Math.max(i, a)), [c, u * 100, a * 100];
};
convert$4.rgb.cmyk = function(r) {
  var s = r[0] / 255, i = r[1] / 255, a = r[2] / 255, c, u, l, p;
  return p = Math.min(1 - s, 1 - i, 1 - a), c = (1 - s - p) / (1 - p) || 0, u = (1 - i - p) / (1 - p) || 0, l = (1 - a - p) / (1 - p) || 0, [c * 100, u * 100, l * 100, p * 100];
};
function comparativeDistance(r, s) {
  return Math.pow(r[0] - s[0], 2) + Math.pow(r[1] - s[1], 2) + Math.pow(r[2] - s[2], 2);
}
convert$4.rgb.keyword = function(r) {
  var s = reverseKeywords[r];
  if (s)
    return s;
  var i = 1 / 0, a;
  for (var c in cssKeywords)
    if (cssKeywords.hasOwnProperty(c)) {
      var u = cssKeywords[c], l = comparativeDistance(r, u);
      l < i && (i = l, a = c);
    }
  return a;
};
convert$4.keyword.rgb = function(r) {
  return cssKeywords[r];
};
convert$4.rgb.xyz = function(r) {
  var s = r[0] / 255, i = r[1] / 255, a = r[2] / 255;
  s = s > 0.04045 ? Math.pow((s + 0.055) / 1.055, 2.4) : s / 12.92, i = i > 0.04045 ? Math.pow((i + 0.055) / 1.055, 2.4) : i / 12.92, a = a > 0.04045 ? Math.pow((a + 0.055) / 1.055, 2.4) : a / 12.92;
  var c = s * 0.4124 + i * 0.3576 + a * 0.1805, u = s * 0.2126 + i * 0.7152 + a * 0.0722, l = s * 0.0193 + i * 0.1192 + a * 0.9505;
  return [c * 100, u * 100, l * 100];
};
convert$4.rgb.lab = function(r) {
  var s = convert$4.rgb.xyz(r), i = s[0], a = s[1], c = s[2], u, l, p;
  return i /= 95.047, a /= 100, c /= 108.883, i = i > 8856e-6 ? Math.pow(i, 1 / 3) : 7.787 * i + 16 / 116, a = a > 8856e-6 ? Math.pow(a, 1 / 3) : 7.787 * a + 16 / 116, c = c > 8856e-6 ? Math.pow(c, 1 / 3) : 7.787 * c + 16 / 116, u = 116 * a - 16, l = 500 * (i - a), p = 200 * (a - c), [u, l, p];
};
convert$4.hsl.rgb = function(r) {
  var s = r[0] / 360, i = r[1] / 100, a = r[2] / 100, c, u, l, p, d;
  if (i === 0)
    return d = a * 255, [d, d, d];
  a < 0.5 ? u = a * (1 + i) : u = a + i - a * i, c = 2 * a - u, p = [0, 0, 0];
  for (var m = 0; m < 3; m++)
    l = s + 1 / 3 * -(m - 1), l < 0 && l++, l > 1 && l--, 6 * l < 1 ? d = c + (u - c) * 6 * l : 2 * l < 1 ? d = u : 3 * l < 2 ? d = c + (u - c) * (2 / 3 - l) * 6 : d = c, p[m] = d * 255;
  return p;
};
convert$4.hsl.hsv = function(r) {
  var s = r[0], i = r[1] / 100, a = r[2] / 100, c = i, u = Math.max(a, 0.01), l, p;
  return a *= 2, i *= a <= 1 ? a : 2 - a, c *= u <= 1 ? u : 2 - u, p = (a + i) / 2, l = a === 0 ? 2 * c / (u + c) : 2 * i / (a + i), [s, l * 100, p * 100];
};
convert$4.hsv.rgb = function(r) {
  var s = r[0] / 60, i = r[1] / 100, a = r[2] / 100, c = Math.floor(s) % 6, u = s - Math.floor(s), l = 255 * a * (1 - i), p = 255 * a * (1 - i * u), d = 255 * a * (1 - i * (1 - u));
  switch (a *= 255, c) {
    case 0:
      return [a, d, l];
    case 1:
      return [p, a, l];
    case 2:
      return [l, a, d];
    case 3:
      return [l, p, a];
    case 4:
      return [d, l, a];
    case 5:
      return [a, l, p];
  }
};
convert$4.hsv.hsl = function(r) {
  var s = r[0], i = r[1] / 100, a = r[2] / 100, c = Math.max(a, 0.01), u, l, p;
  return p = (2 - i) * a, u = (2 - i) * c, l = i * c, l /= u <= 1 ? u : 2 - u, l = l || 0, p /= 2, [s, l * 100, p * 100];
};
convert$4.hwb.rgb = function(r) {
  var s = r[0] / 360, i = r[1] / 100, a = r[2] / 100, c = i + a, u, l, p, d;
  c > 1 && (i /= c, a /= c), u = Math.floor(6 * s), l = 1 - a, p = 6 * s - u, u & 1 && (p = 1 - p), d = i + p * (l - i);
  var m, v, f;
  switch (u) {
    default:
    case 6:
    case 0:
      m = l, v = d, f = i;
      break;
    case 1:
      m = d, v = l, f = i;
      break;
    case 2:
      m = i, v = l, f = d;
      break;
    case 3:
      m = i, v = d, f = l;
      break;
    case 4:
      m = d, v = i, f = l;
      break;
    case 5:
      m = l, v = i, f = d;
      break;
  }
  return [m * 255, v * 255, f * 255];
};
convert$4.cmyk.rgb = function(r) {
  var s = r[0] / 100, i = r[1] / 100, a = r[2] / 100, c = r[3] / 100, u, l, p;
  return u = 1 - Math.min(1, s * (1 - c) + c), l = 1 - Math.min(1, i * (1 - c) + c), p = 1 - Math.min(1, a * (1 - c) + c), [u * 255, l * 255, p * 255];
};
convert$4.xyz.rgb = function(r) {
  var s = r[0] / 100, i = r[1] / 100, a = r[2] / 100, c, u, l;
  return c = s * 3.2406 + i * -1.5372 + a * -0.4986, u = s * -0.9689 + i * 1.8758 + a * 0.0415, l = s * 0.0557 + i * -0.204 + a * 1.057, c = c > 31308e-7 ? 1.055 * Math.pow(c, 1 / 2.4) - 0.055 : c * 12.92, u = u > 31308e-7 ? 1.055 * Math.pow(u, 1 / 2.4) - 0.055 : u * 12.92, l = l > 31308e-7 ? 1.055 * Math.pow(l, 1 / 2.4) - 0.055 : l * 12.92, c = Math.min(Math.max(0, c), 1), u = Math.min(Math.max(0, u), 1), l = Math.min(Math.max(0, l), 1), [c * 255, u * 255, l * 255];
};
convert$4.xyz.lab = function(r) {
  var s = r[0], i = r[1], a = r[2], c, u, l;
  return s /= 95.047, i /= 100, a /= 108.883, s = s > 8856e-6 ? Math.pow(s, 1 / 3) : 7.787 * s + 16 / 116, i = i > 8856e-6 ? Math.pow(i, 1 / 3) : 7.787 * i + 16 / 116, a = a > 8856e-6 ? Math.pow(a, 1 / 3) : 7.787 * a + 16 / 116, c = 116 * i - 16, u = 500 * (s - i), l = 200 * (i - a), [c, u, l];
};
convert$4.lab.xyz = function(r) {
  var s = r[0], i = r[1], a = r[2], c, u, l;
  u = (s + 16) / 116, c = i / 500 + u, l = u - a / 200;
  var p = Math.pow(u, 3), d = Math.pow(c, 3), m = Math.pow(l, 3);
  return u = p > 8856e-6 ? p : (u - 16 / 116) / 7.787, c = d > 8856e-6 ? d : (c - 16 / 116) / 7.787, l = m > 8856e-6 ? m : (l - 16 / 116) / 7.787, c *= 95.047, u *= 100, l *= 108.883, [c, u, l];
};
convert$4.lab.lch = function(r) {
  var s = r[0], i = r[1], a = r[2], c, u, l;
  return c = Math.atan2(a, i), u = c * 360 / 2 / Math.PI, u < 0 && (u += 360), l = Math.sqrt(i * i + a * a), [s, l, u];
};
convert$4.lch.lab = function(r) {
  var s = r[0], i = r[1], a = r[2], c, u, l;
  return l = a / 360 * 2 * Math.PI, c = i * Math.cos(l), u = i * Math.sin(l), [s, c, u];
};
convert$4.rgb.ansi16 = function(r) {
  var s = r[0], i = r[1], a = r[2], c = 1 in arguments ? arguments[1] : convert$4.rgb.hsv(r)[2];
  if (c = Math.round(c / 50), c === 0)
    return 30;
  var u = 30 + (Math.round(a / 255) << 2 | Math.round(i / 255) << 1 | Math.round(s / 255));
  return c === 2 && (u += 60), u;
};
convert$4.hsv.ansi16 = function(r) {
  return convert$4.rgb.ansi16(convert$4.hsv.rgb(r), r[2]);
};
convert$4.rgb.ansi256 = function(r) {
  var s = r[0], i = r[1], a = r[2];
  if (s === i && i === a)
    return s < 8 ? 16 : s > 248 ? 231 : Math.round((s - 8) / 247 * 24) + 232;
  var c = 16 + 36 * Math.round(s / 255 * 5) + 6 * Math.round(i / 255 * 5) + Math.round(a / 255 * 5);
  return c;
};
convert$4.ansi16.rgb = function(r) {
  var s = r % 10;
  if (s === 0 || s === 7)
    return r > 50 && (s += 3.5), s = s / 10.5 * 255, [s, s, s];
  var i = (~~(r > 50) + 1) * 0.5, a = (s & 1) * i * 255, c = (s >> 1 & 1) * i * 255, u = (s >> 2 & 1) * i * 255;
  return [a, c, u];
};
convert$4.ansi256.rgb = function(r) {
  if (r >= 232) {
    var s = (r - 232) * 10 + 8;
    return [s, s, s];
  }
  r -= 16;
  var i, a = Math.floor(r / 36) / 5 * 255, c = Math.floor((i = r % 36) / 6) / 5 * 255, u = i % 6 / 5 * 255;
  return [a, c, u];
};
convert$4.rgb.hex = function(r) {
  var s = ((Math.round(r[0]) & 255) << 16) + ((Math.round(r[1]) & 255) << 8) + (Math.round(r[2]) & 255), i = s.toString(16).toUpperCase();
  return "000000".substring(i.length) + i;
};
convert$4.hex.rgb = function(r) {
  var s = r.toString(16).match(/[a-f0-9]{6}|[a-f0-9]{3}/i);
  if (!s)
    return [0, 0, 0];
  var i = s[0];
  s[0].length === 3 && (i = i.split("").map(function(p) {
    return p + p;
  }).join(""));
  var a = parseInt(i, 16), c = a >> 16 & 255, u = a >> 8 & 255, l = a & 255;
  return [c, u, l];
};
convert$4.rgb.hcg = function(r) {
  var s = r[0] / 255, i = r[1] / 255, a = r[2] / 255, c = Math.max(Math.max(s, i), a), u = Math.min(Math.min(s, i), a), l = c - u, p, d;
  return l < 1 ? p = u / (1 - l) : p = 0, l <= 0 ? d = 0 : c === s ? d = (i - a) / l % 6 : c === i ? d = 2 + (a - s) / l : d = 4 + (s - i) / l + 4, d /= 6, d %= 1, [d * 360, l * 100, p * 100];
};
convert$4.hsl.hcg = function(r) {
  var s = r[1] / 100, i = r[2] / 100, a = 1, c = 0;
  return i < 0.5 ? a = 2 * s * i : a = 2 * s * (1 - i), a < 1 && (c = (i - 0.5 * a) / (1 - a)), [r[0], a * 100, c * 100];
};
convert$4.hsv.hcg = function(r) {
  var s = r[1] / 100, i = r[2] / 100, a = s * i, c = 0;
  return a < 1 && (c = (i - a) / (1 - a)), [r[0], a * 100, c * 100];
};
convert$4.hcg.rgb = function(r) {
  var s = r[0] / 360, i = r[1] / 100, a = r[2] / 100;
  if (i === 0)
    return [a * 255, a * 255, a * 255];
  var c = [0, 0, 0], u = s % 1 * 6, l = u % 1, p = 1 - l, d = 0;
  switch (Math.floor(u)) {
    case 0:
      c[0] = 1, c[1] = l, c[2] = 0;
      break;
    case 1:
      c[0] = p, c[1] = 1, c[2] = 0;
      break;
    case 2:
      c[0] = 0, c[1] = 1, c[2] = l;
      break;
    case 3:
      c[0] = 0, c[1] = p, c[2] = 1;
      break;
    case 4:
      c[0] = l, c[1] = 0, c[2] = 1;
      break;
    default:
      c[0] = 1, c[1] = 0, c[2] = p;
  }
  return d = (1 - i) * a, [
    (i * c[0] + d) * 255,
    (i * c[1] + d) * 255,
    (i * c[2] + d) * 255
  ];
};
convert$4.hcg.hsv = function(r) {
  var s = r[1] / 100, i = r[2] / 100, a = s + i * (1 - s), c = 0;
  return a > 0 && (c = s / a), [r[0], c * 100, a * 100];
};
convert$4.hcg.hsl = function(r) {
  var s = r[1] / 100, i = r[2] / 100, a = i * (1 - s) + 0.5 * s, c = 0;
  return a > 0 && a < 0.5 ? c = s / (2 * a) : a >= 0.5 && a < 1 && (c = s / (2 * (1 - a))), [r[0], c * 100, a * 100];
};
convert$4.hcg.hwb = function(r) {
  var s = r[1] / 100, i = r[2] / 100, a = s + i * (1 - s);
  return [r[0], (a - s) * 100, (1 - a) * 100];
};
convert$4.hwb.hcg = function(r) {
  var s = r[1] / 100, i = r[2] / 100, a = 1 - i, c = a - s, u = 0;
  return c < 1 && (u = (a - c) / (1 - c)), [r[0], c * 100, u * 100];
};
convert$4.apple.rgb = function(r) {
  return [r[0] / 65535 * 255, r[1] / 65535 * 255, r[2] / 65535 * 255];
};
convert$4.rgb.apple = function(r) {
  return [r[0] / 255 * 65535, r[1] / 255 * 65535, r[2] / 255 * 65535];
};
convert$4.gray.rgb = function(r) {
  return [r[0] / 100 * 255, r[0] / 100 * 255, r[0] / 100 * 255];
};
convert$4.gray.hsl = convert$4.gray.hsv = function(r) {
  return [0, 0, r[0]];
};
convert$4.gray.hwb = function(r) {
  return [0, 100, r[0]];
};
convert$4.gray.cmyk = function(r) {
  return [0, 0, 0, r[0]];
};
convert$4.gray.lab = function(r) {
  return [r[0], 0, 0];
};
convert$4.gray.hex = function(r) {
  var s = Math.round(r[0] / 100 * 255) & 255, i = (s << 16) + (s << 8) + s, a = i.toString(16).toUpperCase();
  return "000000".substring(a.length) + a;
};
convert$4.rgb.gray = function(r) {
  var s = (r[0] + r[1] + r[2]) / 3;
  return [s / 255 * 100];
};
var conversions$1 = conversionsExports;
function buildGraph() {
  for (var r = {}, s = Object.keys(conversions$1), i = s.length, a = 0; a < i; a++)
    r[s[a]] = {
      // http://jsperf.com/1-vs-infinity
      // micro-opt, but this is simple.
      distance: -1,
      parent: null
    };
  return r;
}
function deriveBFS(r) {
  var s = buildGraph(), i = [r];
  for (s[r].distance = 0; i.length; )
    for (var a = i.pop(), c = Object.keys(conversions$1[a]), u = c.length, l = 0; l < u; l++) {
      var p = c[l], d = s[p];
      d.distance === -1 && (d.distance = s[a].distance + 1, d.parent = a, i.unshift(p));
    }
  return s;
}
function link(r, s) {
  return function(i) {
    return s(r(i));
  };
}
function wrapConversion(r, s) {
  for (var i = [s[r].parent, r], a = conversions$1[s[r].parent][r], c = s[r].parent; s[c].parent; )
    i.unshift(s[c].parent), a = link(conversions$1[s[c].parent][c], a), c = s[c].parent;
  return a.conversion = i, a;
}
var route$1 = function(r) {
  for (var s = deriveBFS(r), i = {}, a = Object.keys(s), c = a.length, u = 0; u < c; u++) {
    var l = a[u], p = s[l];
    p.parent !== null && (i[l] = wrapConversion(l, s));
  }
  return i;
}, conversions = conversionsExports, route = route$1, convert$3 = {}, models = Object.keys(conversions);
function wrapRaw(r) {
  var s = function(i) {
    return i == null ? i : (arguments.length > 1 && (i = Array.prototype.slice.call(arguments)), r(i));
  };
  return "conversion" in r && (s.conversion = r.conversion), s;
}
function wrapRounded(r) {
  var s = function(i) {
    if (i == null)
      return i;
    arguments.length > 1 && (i = Array.prototype.slice.call(arguments));
    var a = r(i);
    if (typeof a == "object")
      for (var c = a.length, u = 0; u < c; u++)
        a[u] = Math.round(a[u]);
    return a;
  };
  return "conversion" in r && (s.conversion = r.conversion), s;
}
models.forEach(function(r) {
  convert$3[r] = {}, Object.defineProperty(convert$3[r], "channels", { value: conversions[r].channels }), Object.defineProperty(convert$3[r], "labels", { value: conversions[r].labels });
  var s = route(r), i = Object.keys(s);
  i.forEach(function(a) {
    var c = s[a];
    convert$3[r][a] = wrapRounded(c), convert$3[r][a].raw = wrapRaw(c);
  });
});
var colorConvert = convert$3, colorNames = colorName, colorString = {
  getRgba,
  getHsla,
  getRgb,
  getHsl,
  getHwb,
  getAlpha,
  hexString,
  rgbString,
  rgbaString,
  percentString,
  percentaString,
  hslString,
  hslaString,
  hwbString,
  keyword
};
function getRgba(r) {
  if (r) {
    var s = /^#([a-fA-F0-9]{3})$/, i = /^#([a-fA-F0-9]{6})$/, a = /^rgba?\(\s*([+-]?\d+)\s*,\s*([+-]?\d+)\s*,\s*([+-]?\d+)\s*(?:,\s*([+-]?[\d\.]+)\s*)?\)$/, c = /^rgba?\(\s*([+-]?[\d\.]+)\%\s*,\s*([+-]?[\d\.]+)\%\s*,\s*([+-]?[\d\.]+)\%\s*(?:,\s*([+-]?[\d\.]+)\s*)?\)$/, u = /(\D+)/, l = [0, 0, 0], p = 1, d = r.match(s);
    if (d) {
      d = d[1];
      for (var m = 0; m < l.length; m++)
        l[m] = parseInt(d[m] + d[m], 16);
    } else if (d = r.match(i)) {
      d = d[1];
      for (var m = 0; m < l.length; m++)
        l[m] = parseInt(d.slice(m * 2, m * 2 + 2), 16);
    } else if (d = r.match(a)) {
      for (var m = 0; m < l.length; m++)
        l[m] = parseInt(d[m + 1]);
      p = parseFloat(d[4]);
    } else if (d = r.match(c)) {
      for (var m = 0; m < l.length; m++)
        l[m] = Math.round(parseFloat(d[m + 1]) * 2.55);
      p = parseFloat(d[4]);
    } else if (d = r.match(u)) {
      if (d[1] == "transparent")
        return [0, 0, 0, 0];
      if (l = colorNames[d[1]], !l)
        return;
    }
    for (var m = 0; m < l.length; m++)
      l[m] = scale(l[m], 0, 255);
    return !p && p != 0 ? p = 1 : p = scale(p, 0, 1), l[3] = p, l;
  }
}
function getHsla(r) {
  if (r) {
    var s = /^hsla?\(\s*([+-]?\d+)(?:deg)?\s*,\s*([+-]?[\d\.]+)%\s*,\s*([+-]?[\d\.]+)%\s*(?:,\s*([+-]?[\d\.]+)\s*)?\)/, i = r.match(s);
    if (i) {
      var a = parseFloat(i[4]), c = scale(parseInt(i[1]), 0, 360), u = scale(parseFloat(i[2]), 0, 100), l = scale(parseFloat(i[3]), 0, 100), p = scale(isNaN(a) ? 1 : a, 0, 1);
      return [c, u, l, p];
    }
  }
}
function getHwb(r) {
  if (r) {
    var s = /^hwb\(\s*([+-]?\d+)(?:deg)?\s*,\s*([+-]?[\d\.]+)%\s*,\s*([+-]?[\d\.]+)%\s*(?:,\s*([+-]?[\d\.]+)\s*)?\)/, i = r.match(s);
    if (i) {
      var a = parseFloat(i[4]), c = scale(parseInt(i[1]), 0, 360), u = scale(parseFloat(i[2]), 0, 100), l = scale(parseFloat(i[3]), 0, 100), p = scale(isNaN(a) ? 1 : a, 0, 1);
      return [c, u, l, p];
    }
  }
}
function getRgb(r) {
  var s = getRgba(r);
  return s && s.slice(0, 3);
}
function getHsl(r) {
  var s = getHsla(r);
  return s && s.slice(0, 3);
}
function getAlpha(r) {
  var s = getRgba(r);
  if (s)
    return s[3];
  if (s = getHsla(r))
    return s[3];
  if (s = getHwb(r))
    return s[3];
}
function hexString(r) {
  return "#" + hexDouble(r[0]) + hexDouble(r[1]) + hexDouble(r[2]);
}
function rgbString(r, s) {
  return s < 1 || r[3] && r[3] < 1 ? rgbaString(r, s) : "rgb(" + r[0] + ", " + r[1] + ", " + r[2] + ")";
}
function rgbaString(r, s) {
  return s === void 0 && (s = r[3] !== void 0 ? r[3] : 1), "rgba(" + r[0] + ", " + r[1] + ", " + r[2] + ", " + s + ")";
}
function percentString(r, s) {
  if (s < 1 || r[3] && r[3] < 1)
    return percentaString(r, s);
  var i = Math.round(r[0] / 255 * 100), a = Math.round(r[1] / 255 * 100), c = Math.round(r[2] / 255 * 100);
  return "rgb(" + i + "%, " + a + "%, " + c + "%)";
}
function percentaString(r, s) {
  var i = Math.round(r[0] / 255 * 100), a = Math.round(r[1] / 255 * 100), c = Math.round(r[2] / 255 * 100);
  return "rgba(" + i + "%, " + a + "%, " + c + "%, " + (s || r[3] || 1) + ")";
}
function hslString(r, s) {
  return s < 1 || r[3] && r[3] < 1 ? hslaString(r, s) : "hsl(" + r[0] + ", " + r[1] + "%, " + r[2] + "%)";
}
function hslaString(r, s) {
  return s === void 0 && (s = r[3] !== void 0 ? r[3] : 1), "hsla(" + r[0] + ", " + r[1] + "%, " + r[2] + "%, " + s + ")";
}
function hwbString(r, s) {
  return s === void 0 && (s = r[3] !== void 0 ? r[3] : 1), "hwb(" + r[0] + ", " + r[1] + "%, " + r[2] + "%" + (s !== void 0 && s !== 1 ? ", " + s : "") + ")";
}
function keyword(r) {
  return reverseNames[r.slice(0, 3)];
}
function scale(r, s, i) {
  return Math.min(Math.max(s, r), i);
}
function hexDouble(r) {
  var s = r.toString(16).toUpperCase();
  return s.length < 2 ? "0" + s : s;
}
var reverseNames = {};
for (var name in colorNames)
  reverseNames[colorNames[name]] = name;
var clone$1 = cloneExports, convert$2 = colorConvert, string = colorString, Color$1 = function(r) {
  if (r instanceof Color$1)
    return r;
  if (!(this instanceof Color$1))
    return new Color$1(r);
  this.values = {
    rgb: [0, 0, 0],
    hsl: [0, 0, 0],
    hsv: [0, 0, 0],
    hwb: [0, 0, 0],
    cmyk: [0, 0, 0, 0],
    alpha: 1
  };
  var s;
  if (typeof r == "string")
    if (s = string.getRgba(r), s)
      this.setValues("rgb", s);
    else if (s = string.getHsla(r))
      this.setValues("hsl", s);
    else if (s = string.getHwb(r))
      this.setValues("hwb", s);
    else
      throw new Error('Unable to parse color from string "' + r + '"');
  else if (typeof r == "object")
    if (s = r, s.r !== void 0 || s.red !== void 0)
      this.setValues("rgb", s);
    else if (s.l !== void 0 || s.lightness !== void 0)
      this.setValues("hsl", s);
    else if (s.v !== void 0 || s.value !== void 0)
      this.setValues("hsv", s);
    else if (s.w !== void 0 || s.whiteness !== void 0)
      this.setValues("hwb", s);
    else if (s.c !== void 0 || s.cyan !== void 0)
      this.setValues("cmyk", s);
    else
      throw new Error("Unable to parse color from object " + JSON.stringify(r));
};
Color$1.prototype = {
  rgb: function() {
    return this.setSpace("rgb", arguments);
  },
  hsl: function() {
    return this.setSpace("hsl", arguments);
  },
  hsv: function() {
    return this.setSpace("hsv", arguments);
  },
  hwb: function() {
    return this.setSpace("hwb", arguments);
  },
  cmyk: function() {
    return this.setSpace("cmyk", arguments);
  },
  rgbArray: function() {
    return this.values.rgb;
  },
  hslArray: function() {
    return this.values.hsl;
  },
  hsvArray: function() {
    return this.values.hsv;
  },
  hwbArray: function() {
    return this.values.alpha !== 1 ? this.values.hwb.concat([this.values.alpha]) : this.values.hwb;
  },
  cmykArray: function() {
    return this.values.cmyk;
  },
  rgbaArray: function() {
    var r = this.values.rgb;
    return r.concat([this.values.alpha]);
  },
  rgbaArrayNormalized: function() {
    for (var r = this.values.rgb, s = [], i = 0; i < 3; i++)
      s[i] = r[i] / 255;
    return s.push(this.values.alpha), s;
  },
  hslaArray: function() {
    var r = this.values.hsl;
    return r.concat([this.values.alpha]);
  },
  alpha: function(r) {
    return r === void 0 ? this.values.alpha : (this.setValues("alpha", r), this);
  },
  red: function(r) {
    return this.setChannel("rgb", 0, r);
  },
  green: function(r) {
    return this.setChannel("rgb", 1, r);
  },
  blue: function(r) {
    return this.setChannel("rgb", 2, r);
  },
  hue: function(r) {
    return r && (r %= 360, r = r < 0 ? 360 + r : r), this.setChannel("hsl", 0, r);
  },
  saturation: function(r) {
    return this.setChannel("hsl", 1, r);
  },
  lightness: function(r) {
    return this.setChannel("hsl", 2, r);
  },
  saturationv: function(r) {
    return this.setChannel("hsv", 1, r);
  },
  whiteness: function(r) {
    return this.setChannel("hwb", 1, r);
  },
  blackness: function(r) {
    return this.setChannel("hwb", 2, r);
  },
  value: function(r) {
    return this.setChannel("hsv", 2, r);
  },
  cyan: function(r) {
    return this.setChannel("cmyk", 0, r);
  },
  magenta: function(r) {
    return this.setChannel("cmyk", 1, r);
  },
  yellow: function(r) {
    return this.setChannel("cmyk", 2, r);
  },
  black: function(r) {
    return this.setChannel("cmyk", 3, r);
  },
  hexString: function() {
    return string.hexString(this.values.rgb);
  },
  rgbString: function() {
    return string.rgbString(this.values.rgb, this.values.alpha);
  },
  rgbaString: function() {
    return string.rgbaString(this.values.rgb, this.values.alpha);
  },
  percentString: function() {
    return string.percentString(this.values.rgb, this.values.alpha);
  },
  hslString: function() {
    return string.hslString(this.values.hsl, this.values.alpha);
  },
  hslaString: function() {
    return string.hslaString(this.values.hsl, this.values.alpha);
  },
  hwbString: function() {
    return string.hwbString(this.values.hwb, this.values.alpha);
  },
  keyword: function() {
    return string.keyword(this.values.rgb, this.values.alpha);
  },
  rgbNumber: function() {
    return this.values.rgb[0] << 16 | this.values.rgb[1] << 8 | this.values.rgb[2];
  },
  luminosity: function() {
    for (var r = this.values.rgb, s = [], i = 0; i < r.length; i++) {
      var a = r[i] / 255;
      s[i] = a <= 0.03928 ? a / 12.92 : Math.pow((a + 0.055) / 1.055, 2.4);
    }
    return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
  },
  contrast: function(r) {
    var s = this.luminosity(), i = r.luminosity();
    return s > i ? (s + 0.05) / (i + 0.05) : (i + 0.05) / (s + 0.05);
  },
  level: function(r) {
    var s = this.contrast(r);
    return s >= 7.1 ? "AAA" : s >= 4.5 ? "AA" : "";
  },
  dark: function() {
    var r = this.values.rgb, s = (r[0] * 299 + r[1] * 587 + r[2] * 114) / 1e3;
    return s < 128;
  },
  light: function() {
    return !this.dark();
  },
  negate: function() {
    for (var r = [], s = 0; s < 3; s++)
      r[s] = 255 - this.values.rgb[s];
    return this.setValues("rgb", r), this;
  },
  lighten: function(r) {
    return this.values.hsl[2] += this.values.hsl[2] * r, this.setValues("hsl", this.values.hsl), this;
  },
  darken: function(r) {
    return this.values.hsl[2] -= this.values.hsl[2] * r, this.setValues("hsl", this.values.hsl), this;
  },
  saturate: function(r) {
    return this.values.hsl[1] += this.values.hsl[1] * r, this.setValues("hsl", this.values.hsl), this;
  },
  desaturate: function(r) {
    return this.values.hsl[1] -= this.values.hsl[1] * r, this.setValues("hsl", this.values.hsl), this;
  },
  whiten: function(r) {
    return this.values.hwb[1] += this.values.hwb[1] * r, this.setValues("hwb", this.values.hwb), this;
  },
  blacken: function(r) {
    return this.values.hwb[2] += this.values.hwb[2] * r, this.setValues("hwb", this.values.hwb), this;
  },
  greyscale: function() {
    var r = this.values.rgb, s = r[0] * 0.3 + r[1] * 0.59 + r[2] * 0.11;
    return this.setValues("rgb", [s, s, s]), this;
  },
  clearer: function(r) {
    return this.setValues("alpha", this.values.alpha - this.values.alpha * r), this;
  },
  opaquer: function(r) {
    return this.setValues("alpha", this.values.alpha + this.values.alpha * r), this;
  },
  rotate: function(r) {
    var s = this.values.hsl[0];
    return s = (s + r) % 360, s = s < 0 ? 360 + s : s, this.values.hsl[0] = s, this.setValues("hsl", this.values.hsl), this;
  },
  /**
   * Ported from sass implementation in C
   * https://github.com/sass/libsass/blob/0e6b4a2850092356aa3ece07c6b249f0221caced/functions.cpp#L209
   */
  mix: function(r, s) {
    var i = this, a = r, c = s === void 0 ? 0.5 : s, u = 2 * c - 1, l = i.alpha() - a.alpha(), p = ((u * l === -1 ? u : (u + l) / (1 + u * l)) + 1) / 2, d = 1 - p;
    return this.rgb(
      p * i.red() + d * a.red(),
      p * i.green() + d * a.green(),
      p * i.blue() + d * a.blue()
    ).alpha(i.alpha() * c + a.alpha() * (1 - c));
  },
  toJSON: function() {
    return this.rgb();
  },
  clone: function() {
    var r = new Color$1();
    return r.values = clone$1(this.values), r;
  }
};
Color$1.prototype.getValues = function(r) {
  for (var s = {}, i = 0; i < r.length; i++)
    s[r.charAt(i)] = this.values[r][i];
  return this.values.alpha !== 1 && (s.a = this.values.alpha), s;
};
Color$1.prototype.setValues = function(r, s) {
  var i = {
    rgb: ["red", "green", "blue"],
    hsl: ["hue", "saturation", "lightness"],
    hsv: ["hue", "saturation", "value"],
    hwb: ["hue", "whiteness", "blackness"],
    cmyk: ["cyan", "magenta", "yellow", "black"]
  }, a = {
    rgb: [255, 255, 255],
    hsl: [360, 100, 100],
    hsv: [360, 100, 100],
    hwb: [360, 100, 100],
    cmyk: [100, 100, 100, 100]
  }, c, u = 1;
  if (r === "alpha")
    u = s;
  else if (s.length)
    this.values[r] = s.slice(0, r.length), u = s[r.length];
  else if (s[r.charAt(0)] !== void 0) {
    for (c = 0; c < r.length; c++)
      this.values[r][c] = s[r.charAt(c)];
    u = s.a;
  } else if (s[i[r][0]] !== void 0) {
    var l = i[r];
    for (c = 0; c < r.length; c++)
      this.values[r][c] = s[l[c]];
    u = s.alpha;
  }
  if (this.values.alpha = Math.max(0, Math.min(1, u === void 0 ? this.values.alpha : u)), r === "alpha")
    return !1;
  var p;
  for (c = 0; c < r.length; c++)
    p = Math.max(0, Math.min(a[r][c], this.values[r][c])), this.values[r][c] = Math.round(p);
  for (var d in i)
    for (d !== r && (this.values[d] = convert$2[r][d](this.values[r])), c = 0; c < d.length; c++)
      p = Math.max(0, Math.min(a[d][c], this.values[d][c])), this.values[d][c] = Math.round(p);
  return !0;
};
Color$1.prototype.setSpace = function(r, s) {
  var i = s[0];
  return i === void 0 ? this.getValues(r) : (typeof i == "number" && (i = Array.prototype.slice.call(s)), this.setValues(r, i), this);
};
Color$1.prototype.setChannel = function(r, s, i) {
  return i === void 0 ? this.values[r][s] : i === this.values[r][s] ? this : (this.values[r][s] = i, this.setValues(r, this.values[r]), this);
};
var color = Color$1, browserExports = {}, browser$1 = {
  get exports() {
    return browserExports;
  },
  set exports(r) {
    browserExports = r;
  }
}, ms, hasRequiredMs;
function requireMs() {
  if (hasRequiredMs)
    return ms;
  hasRequiredMs = 1;
  var r = 1e3, s = r * 60, i = s * 60, a = i * 24, c = a * 7, u = a * 365.25;
  ms = function(v, f) {
    f = f || {};
    var h = typeof v;
    if (h === "string" && v.length > 0)
      return l(v);
    if (h === "number" && isFinite(v))
      return f.long ? d(v) : p(v);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(v)
    );
  };
  function l(v) {
    if (v = String(v), !(v.length > 100)) {
      var f = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        v
      );
      if (f) {
        var h = parseFloat(f[1]), w = (f[2] || "ms").toLowerCase();
        switch (w) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return h * u;
          case "weeks":
          case "week":
          case "w":
            return h * c;
          case "days":
          case "day":
          case "d":
            return h * a;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return h * i;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return h * s;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return h * r;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return h;
          default:
            return;
        }
      }
    }
  }
  function p(v) {
    var f = Math.abs(v);
    return f >= a ? Math.round(v / a) + "d" : f >= i ? Math.round(v / i) + "h" : f >= s ? Math.round(v / s) + "m" : f >= r ? Math.round(v / r) + "s" : v + "ms";
  }
  function d(v) {
    var f = Math.abs(v);
    return f >= a ? m(v, f, a, "day") : f >= i ? m(v, f, i, "hour") : f >= s ? m(v, f, s, "minute") : f >= r ? m(v, f, r, "second") : v + " ms";
  }
  function m(v, f, h, w) {
    var g = f >= h * 1.5;
    return Math.round(v / h) + " " + w + (g ? "s" : "");
  }
  return ms;
}
function setup(r) {
  i.debug = i, i.default = i, i.coerce = d, i.disable = l, i.enable = u, i.enabled = p, i.humanize = requireMs(), Object.keys(r).forEach(function(m) {
    i[m] = r[m];
  }), i.instances = [], i.names = [], i.skips = [], i.formatters = {};
  function s(m) {
    for (var v = 0, f = 0; f < m.length; f++)
      v = (v << 5) - v + m.charCodeAt(f), v |= 0;
    return i.colors[Math.abs(v) % i.colors.length];
  }
  i.selectColor = s;
  function i(m) {
    var v;
    function f() {
      if (f.enabled) {
        for (var h = arguments.length, w = new Array(h), g = 0; g < h; g++)
          w[g] = arguments[g];
        var _ = f, y = Number(new Date()), b = y - (v || y);
        _.diff = b, _.prev = v, _.curr = y, v = y, w[0] = i.coerce(w[0]), typeof w[0] != "string" && w.unshift("%O");
        var S = 0;
        w[0] = w[0].replace(/%([a-zA-Z%])/g, function(E, C) {
          if (E === "%%")
            return E;
          S++;
          var k = i.formatters[C];
          if (typeof k == "function") {
            var $ = w[S];
            E = k.call(_, $), w.splice(S, 1), S--;
          }
          return E;
        }), i.formatArgs.call(_, w);
        var P = _.log || i.log;
        P.apply(_, w);
      }
    }
    return f.namespace = m, f.enabled = i.enabled(m), f.useColors = i.useColors(), f.color = s(m), f.destroy = a, f.extend = c, typeof i.init == "function" && i.init(f), i.instances.push(f), f;
  }
  function a() {
    var m = i.instances.indexOf(this);
    return m !== -1 ? (i.instances.splice(m, 1), !0) : !1;
  }
  function c(m, v) {
    return i(this.namespace + (typeof v > "u" ? ":" : v) + m);
  }
  function u(m) {
    i.save(m), i.names = [], i.skips = [];
    var v, f = (typeof m == "string" ? m : "").split(/[\s,]+/), h = f.length;
    for (v = 0; v < h; v++)
      f[v] && (m = f[v].replace(/\*/g, ".*?"), m[0] === "-" ? i.skips.push(new RegExp("^" + m.substr(1) + "$")) : i.names.push(new RegExp("^" + m + "$")));
    for (v = 0; v < i.instances.length; v++) {
      var w = i.instances[v];
      w.enabled = i.enabled(w.namespace);
    }
  }
  function l() {
    i.enable("");
  }
  function p(m) {
    if (m[m.length - 1] === "*")
      return !0;
    var v, f;
    for (v = 0, f = i.skips.length; v < f; v++)
      if (i.skips[v].test(m))
        return !1;
    for (v = 0, f = i.names.length; v < f; v++)
      if (i.names[v].test(m))
        return !0;
    return !1;
  }
  function d(m) {
    return m instanceof Error ? m.stack || m.message : m;
  }
  return i.enable(i.load()), i;
}
var common$2 = setup;
(function(r, s) {
  "use strict";
  function i(v) {
    return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? i = function(h) {
      return typeof h;
    } : i = function(h) {
      return h && typeof Symbol == "function" && h.constructor === Symbol && h !== Symbol.prototype ? "symbol" : typeof h;
    }, i(v);
  }
  s.log = u, s.formatArgs = c, s.save = l, s.load = p, s.useColors = a, s.storage = d(), s.colors = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"];
  function a() {
    return typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs) ? !0 : typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/) ? !1 : typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
    typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
    // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
    typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
    typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
  }
  function c(v) {
    if (v[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + v[0] + (this.useColors ? "%c " : " ") + "+" + r.exports.humanize(this.diff), !!this.useColors) {
      var f = "color: " + this.color;
      v.splice(1, 0, f, "color: inherit");
      var h = 0, w = 0;
      v[0].replace(/%[a-zA-Z%]/g, function(g) {
        g !== "%%" && (h++, g === "%c" && (w = h));
      }), v.splice(w, 0, f);
    }
  }
  function u() {
    var v;
    return (typeof console > "u" ? "undefined" : i(console)) === "object" && console.log && (v = console).log.apply(v, arguments);
  }
  function l(v) {
    try {
      v ? s.storage.setItem("debug", v) : s.storage.removeItem("debug");
    } catch {
    }
  }
  function p() {
    var v;
    try {
      v = s.storage.getItem("debug");
    } catch {
    }
    return !v && typeof process < "u" && "env" in process && (v = process.env.DEBUG), v;
  }
  function d() {
    try {
      return localStorage;
    } catch {
    }
  }
  r.exports = common$2(s);
  var m = r.exports.formatters;
  m.j = function(v) {
    try {
      return JSON.stringify(v);
    } catch (f) {
      return "[UnexpectedJSONParseError]: " + f.message;
    }
  };
})(browser$1, browserExports);
const browser = browserExports;
var balanced$1 = balancedMatch, debug = browserExports("css-color-function:parse"), parse_1$1 = parse$2;
function parse$2(r) {
  typeof r != "string" && (r = r.toString()), debug("string %s", r);
  function s(v) {
    var f = v.exec(r);
    if (f)
      return r = r.slice(f[0].length), f.slice(1);
  }
  function i() {
    s(/^\s+/);
  }
  function a() {
    var v = s(/^\)/);
    if (v)
      return debug("rparen"), v;
  }
  function c() {
    var v = s(/^([\+\-\*])/);
    if (v) {
      var f = {};
      return f.type = "modifier", f.value = v[0], debug("modifier %o", f), f;
    }
  }
  function u() {
    var v = s(/^([^\)\s]+)/);
    if (v) {
      var f = {};
      return f.type = "number", f.value = v[0], debug("number %o", f), f;
    }
  }
  function l() {
    for (var v = [], f; f = c() || m() || u(); )
      v.push(f), i();
    return debug("args %o", v), v;
  }
  function p() {
    var v = s(/^(\w+)\(/);
    if (v) {
      i();
      var f, h = {};
      return h.type = "function", h.name = v[0], h.arguments = l(), a(), debug("adjuster %o", h), h;
    }
  }
  function d() {
    var v = {};
    v.type = "color";
    var f = s(/([^\)\s]+)/)[0];
    if (f.indexOf("(") != -1) {
      var h = s(/([^\)]*?\))/)[0];
      f = f + h;
    }
    return v.value = f, i(), v;
  }
  function m() {
    if (r.match(/^color\(/)) {
      var v = balanced$1("(", ")", r);
      if (!v)
        throw new SyntaxError("Missing closing parenthese for '" + r + "'");
      if (v.body === "")
        throw new SyntaxError("color() function cannot be empty");
      r = v.body, i();
      var f = {};
      f.type = "function", f.name = "color", f.arguments = [m() || d()], debug("function arguments %o", f.arguments);
      for (var h; h = p(); )
        f.arguments.push(h), i();
      return r = v.post, i(), debug("function %o", f), f;
    }
  }
  return m();
}
var adjusters$1 = {};
(function(r) {
  var s = color;
  r.red = i("red"), r.blue = i("blue"), r.green = i("green"), r.alpha = r.a = i("alpha"), r.rgb = function() {
  }, r.hue = r.h = a("hue"), r.saturation = r.s = a("saturation"), r.lightness = r.l = a("lightness"), r.whiteness = r.w = a("whiteness"), r.blackness = r.b = a("blackness"), r.blend = function(p, d) {
    var m = p.alpha();
    p.alpha(1);
    var v = new s(d[0].value), f = 1 - parseInt(d[1].value, 10) / 100;
    p.mix(v, f).alpha(m);
  }, r.tint = function(p, d) {
    d.unshift({ type: "argument", value: "white" }), r.blend(p, d);
  }, r.shade = function(p, d) {
    d.unshift({ type: "argument", value: "black" }), r.blend(p, d);
  }, r.contrast = function(p, d) {
    d.length == 0 && d.push({ type: "argument", value: "100%" });
    var m = 1 - parseInt(d[0].value, 10) / 100, v = p.luminosity() < 0.5 ? new s({ h: p.hue(), w: 100, b: 0 }) : new s({ h: p.hue(), w: 0, b: 100 }), f = v, h = 4.5;
    if (p.contrast(v) > h) {
      var f = l(h, p, v), w = f.alpha();
      f.alpha(1), f.mix(v, m).alpha(w);
    }
    p.hwb(f.hwb());
  };
  function i(p) {
    return function(d, m) {
      var v;
      m[0].type == "modifier" && (v = m.shift().value);
      var f = m[0].value;
      f.indexOf("%") != -1 ? (f = parseInt(f, 10) / 100, v ? v != "*" && (f = d[p]() * f) : f = f * (p == "alpha" ? 1 : 255)) : f = Number(f), d[p](u(d[p](), f, v));
    };
  }
  function a(p) {
    return function(d, m) {
      var v;
      m[0].type == "modifier" && (v = m.shift().value);
      var f = parseFloat(m[0].value, 10);
      d[p](u(d[p](), f, v));
    };
  }
  function c(p, d) {
    var m = parseInt(d, 10) / 100;
    return p * m;
  }
  function u(p, d, m) {
    switch (m) {
      case "+":
        return p + d;
      case "-":
        return p - d;
      case "*":
        return p * d;
      default:
        return d;
    }
  }
  function l(p, d, m) {
    for (var v = d.hue(), f = d.clone(), h = d.whiteness(), w = d.blackness(), g = m.whiteness(), _ = m.blackness(); Math.abs(h - g) > 1 || Math.abs(w - _) > 1; ) {
      var y = Math.round((g + h) / 2), b = Math.round((_ + w) / 2);
      f.whiteness(y), f.blackness(b), f.contrast(d) > p ? (g = y, _ = b) : (h = y, w = b);
    }
    return f;
  }
})(adjusters$1);
var balanced = balancedMatch, Color = color, parse$1 = parse_1$1, adjusters = adjusters$1, convert_1$1 = convert$1;
function convert$1(r) {
  var s = r.indexOf("color(");
  if (s == -1)
    return r;
  if (r = r.slice(s), r = balanced("(", ")", r), !r)
    throw new SyntaxError("Missing closing parenthese for '" + r + "'");
  var i = parse$1("color(" + r.body + ")");
  return toRGB(i) + convert$1(r.post);
}
function toRGB(r) {
  var s = new Color(r.arguments[0].type == "function" ? toRGB(r.arguments[0]) : r.arguments[0].value), i = r.arguments.slice(1);
  return i.forEach(function(a) {
    var c = a.name;
    if (!adjusters[c])
      throw new Error("Unknown <color-adjuster> '" + c + "'");
    a.arguments.forEach(function(u) {
      u.type == "function" && u.name == "color" && (u.value = toRGB(u), u.type = "color", delete u.name);
    }), adjusters[c](s, a.arguments);
  }), s.rgbString();
}
var convert = convert_1$1, parse = parse_1$1, convert_1 = lib.convert = convert, parse_1 = lib.parse = parse;
class Storage {
  constructor() {
    z(this, "prefix", "");
    this.prefix = getAppType() == "admin" ? "admin" : "site";
  }
  setPrefix(s) {
    this.prefix = s;
  }
  /**
   * 设置缓存
   * @param param
   */
  set(s) {
    try {
      window.localStorage.setItem(`${this.prefix}.${s.key}`, JSON.stringify(s.data)), typeof s.success == "function" && s.success();
    } catch (i) {
      typeof s.fail == "function" && s.fail(i);
    }
  }
  /**
   * 获取缓存
   * @param key
   * @returns
   */
  get(s) {
    try {
      const i = window.localStorage.getItem(`${this.prefix}.${s}`);
      return i === null ? null : JSON.parse(i);
    } catch {
      const a = window.localStorage.getItem(`${this.prefix}.${s}`);
      return a !== null ? a : null;
    }
  }
  /**
   * 移除指定缓存
   * @param key
   */
  remove(s) {
    typeof s == "string" ? window.localStorage.removeItem(`${this.prefix}.${s}`) : s.forEach((i) => {
      window.localStorage.removeItem(`${this.prefix}.${i}`);
    });
  }
  /**
   * 清理缓存
   */
  clear() {
    window.localStorage.clear();
  }
}
const storage = new Storage(), env = (typeof window < "u" ? window.__ENV__ : null) || {}, APP_BASE_URL = env.VITE_APP_BASE_URL || "/adminapi/", IMG_DOMAIN = env.VITE_IMG_DOMAIN || "https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com", HEADER_TOKEN_KEY = env.VITE_REQUEST_HEADER_TOKEN_KEY || "token", HEADER_SITEID_KEY = env.VITE_REQUEST_HEADER_SITEID_KEY || "site-id", DEFAULT_TITLE = env.VITE_DETAULT_TITLE || {}.VITE_DETAULT_TITLE || "", envConfig = {
  VITE_APP_BASE_URL: APP_BASE_URL,
  VITE_IMG_DOMAIN: IMG_DOMAIN,
  VITE_REQUEST_HEADER_TOKEN_KEY: HEADER_TOKEN_KEY,
  VITE_REQUEST_HEADER_SITEID_KEY: HEADER_SITEID_KEY,
  VITE_DETAULT_TITLE: DEFAULT_TITLE
};
function useElementIcon(r) {
  for (const [s, i] of Object.entries(ElementPlusIconsVue))
    r.component(s, i);
}
function setThemeColor(r, s = "light") {
  useCssVar("--el-color-primary", null).value = r;
  const i = {
    dark: {
      "light-3": "shade(20%)",
      "light-5": "shade(30%)",
      "light-7": "shade(50%)",
      "light-8": "shade(60%)",
      "light-9": "shade(70%)",
      "dark-2": "tint(20%)"
    },
    light: {
      "dark-2": "shade(20%)",
      "light-3": "tint(30%)",
      "light-5": "tint(50%)",
      "light-7": "tint(70%)",
      "light-8": "tint(80%)",
      "light-9": "tint(90%)"
    }
  };
  Object.keys(i[s]).forEach((a) => {
    useCssVar("--el-color-primary-" + a, null).value = lib.convert(`color(${r} ${i[s][a]})`);
  });
}
function getAppType() {
  const r = location.pathname.split("/").filter((s) => s);
  return r.length ? r[0] : "admin";
}
function setWindowTitle(r = "") {
  const s = useTitle();
  s.value = r || envConfig.VITE_DETAULT_TITLE;
}
function getToken() {
  return storage.get("token");
}
function setToken(r) {
  storage.set({ key: "token", data: r });
}
function removeToken() {
  storage.remove("token");
}
function debounce$1(r, s = 300) {
  let i = null;
  return function(...a) {
    i != null && (clearTimeout(i), i = null), i = setTimeout(() => {
      r.call(this, ...a);
    }, s);
  };
}
function isUrl(r) {
  return r.indexOf("http://") != -1 || r.indexOf("https://") != -1;
}
function img(r) {
  if (!r)
    return "";
  let s = envConfig.VITE_IMG_DOMAIN || location.origin;
  return r.startsWith("/") && (r = r.replace(/^\//, "")), s.endsWith("/") && (s = s.slice(0, -1)), isUrl(r) ? r : `${s}/${r}`;
}
function assetImg(r) {
  return new URL("@/", self.location) + r;
}
function strByteLength(r = "") {
  let s = 0;
  for (let i = 0; i < r.length; i++)
    r.charCodeAt(i) > 127 || r.charCodeAt(i) == 94 ? s += 2 : s++;
  return s;
}
function urlToRouteRaw(r) {
  const s = {}, [i, a] = r.split("?");
  return a && a.split("&").forEach((c) => {
    let [u, l] = c.split("=");
    s[u] = l;
  }), { path: i, query: s };
}
const isArray = (r) => typeof Array.isArray == "function" ? Array.isArray(r) : Object.prototype.toString.call(r) === "[object Array]";
function deepClone(r) {
  if ([null, void 0, NaN, !1].includes(r) || typeof r != "object" && typeof r != "function")
    return r;
  const s = isArray(r) ? [] : {};
  for (const i in r)
    r.hasOwnProperty(i) && (s[i] = typeof r[i] == "object" ? deepClone(r[i]) : r[i]);
  return s;
}
function guid(r = 10, s = !0, i = null) {
  const a = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split(""), c = [];
  if (i = i || a.length, r)
    for (let u = 0; u < r; u++)
      c[u] = a[0 | Math.random() * i];
  else {
    let u;
    c[8] = c[13] = c[18] = c[23] = "-", c[14] = "4";
    for (let l = 0; l < 36; l++)
      c[l] || (u = 0 | Math.random() * 16, c[l] = a[l == 19 ? u & 3 | 8 : u]);
  }
  return s ? (c.shift(), `u${c.join("")}`) : c.join("");
}
function moneyFormat(r) {
  return isNaN(parseFloat(r)) ? r : parseFloat(r).toFixed(2);
}
function timeStampTurnTime(r, s = "") {
  if (r != null && r != "" && r > 0) {
    const i = new Date();
    i.setTime(r * 1e3);
    const a = i.getFullYear();
    let c = i.getMonth() + 1;
    c = c < 10 ? "0" + c : c;
    let u = i.getDate();
    u = u < 10 ? "0" + u : u;
    let l = i.getHours();
    l = l < 10 ? "0" + l : l;
    let p = i.getMinutes(), d = i.getSeconds();
    return p = p < 10 ? "0" + p : p, d = d < 10 ? "0" + d : d, s ? s == "yearMonthDay" ? a + "年" + c + "月" + u + "日" : a + "-" + c + "-" + u : a + "-" + c + "-" + u + " " + l + ":" + p + ":" + d;
  } else
    return "";
}
function getCurrentDataTime(r) {
  const s = (m) => m < 10 ? "0" + m : m, i = new Date(r);
  let a = i.getFullYear(), c = i.getMonth() + 1, u = i.getDate(), l = i.getHours(), p = i.getMinutes(), d = i.getSeconds();
  return c > 12 && (c = c - 12), `${a}-${s(c)}-${s(u)} ${s(l)}:${s(p)}:${s(d)}`;
}
function timeTurnTimeStamp(r) {
  const s = r.split(" ", 2), i = (s[0] ? s[0] : "").split("-", 3), a = (s[1] ? s[1] : "").split(":", 3);
  return new Date(
    parseInt(i[0], 10) || null,
    (parseInt(i[1], 10) || 1) - 1,
    parseInt(i[2], 10) || null,
    parseInt(a[0], 10) || null,
    parseInt(a[1], 10) || null,
    parseInt(a[2], 10) || null
  ).getTime() / 1e3;
}
function filterDigit(r) {
  r.target.value = r.target.value.replace(/[^\d\.]/g, ""), r.target.value = r.target.value.replace(/^\./g, ""), r.target.value = r.target.value.replace(/\.{2,}/g, ".");
  const s = r.target.value.split(".");
  s.length > 1 && s[1].length > 2 && (r.target.value = `${s[0]}.${s[1].slice(0, 2)}`);
}
function filterNumber(r) {
  r.target.value = r.target.value.replace(/[^\d]/g, "");
}
function filterSpecial(r) {
  r.target.value = r.target.value.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, ""), r.target.value = r.target.value.replace(/[`~!@#$%^&*()_\-+=<>?:"{}|,.\/;'\\[\]·~！@#￥%……&*（）——\-+={}|《》？：“”【】、；‘’，。、]/g, "");
}
function filterBlank(r) {
  r.target.value = r.target.value.replace(/\s/g, "");
}
function setTablePageStorage(r = 1, s = 10, i = {}) {
  let a = storage.get("tablePageStorage");
  a || (a = {});
  const c = location.pathname + JSON.stringify(i);
  a[c] = {
    page: r,
    limit: s
  };
  const u = 5;
  Object.keys(a).length > u && delete a[Object.keys(a)[0]], storage.set({ key: "tablePageStorage", data: a });
}
function getTablePageStorage(r = {}) {
  let s = storage.get("tablePageStorage");
  const i = location.pathname + JSON.stringify(r);
  return !s || !s[i] ? s = {
    page: 1,
    limit: 10
  } : s = s[i], s;
}
function distance(r) {
  const s = typeof r == "string" ? parseFloat(r) : r;
  return isNaN(s) ? r.toString() : s < 1 ? parseInt((s * 1e3).toString()) + "m" : s.toFixed(1) + "km";
}
function getImageDimensions(r) {
  return new Promise((s) => {
    const i = new Image();
    i.onload = () => {
      const a = {
        width: i.naturalWidth,
        height: i.naturalHeight
      };
      s(a);
    }, i.onerror = (a) => {
      s(null);
    }, i.src = img(r);
  });
}
const goodsSelectPopupSelectGoodsButton$1 = "选择服务", goodsSelectPopupSelect$1 = "已选", goodsSelectPopupPiece$1 = "个", goodsSelectPopupSelectGoodsDialog$1 = "服务选择", goodsSelectPopupAllGoods$1 = "全部服务", goodsSelectPopupSelectedGoods$1 = "已选服务", goodsSelectPopupGoodsName$1 = "目名称", goodsSelectPopupGoodsNamePlaceholder$1 = "请输入服务名称", goodsSelectPopupGoodsCategory$1 = "服务分类", goodsSelectPopupGoodsCategoryPlaceholder$1 = "全部", goodsSelectPopupGoodsType$1 = "服务类型", goodsSelectPopupGoodsTypePlaceholder$1 = "请选择服务类型", goodsSelectPopupGoodsInfo$1 = "服务", goodsSelectPopupPrice$1 = "价格", goodsSelectPopupSaleNum$1 = "销量", goodsSelectPopupBeforeTip$1 = "已选择", goodsSelectPopupAfterTip$1 = "个服务", goodsSelectPopupClearGoods$1 = "取消选择", goodsSelectPopupGoodsMinTip$1 = "所选服务数量不能少于", goodsSelectPopupGoodsMaxTip$1 = "所选服务数量不能超过", o2oGoodsCategorySelectContentName$1 = "分类名称", o2oGoodsCategorySelectContentImage$1 = "分类图片", o2oSelectPopupCardInfo$1 = "服务信息", o2oSelectPopupCardPrice$1 = "销售价", o2oSelectPopupCardSaleNum$1 = "销量", o2oSelectPopupCardName$1 = "服务名称", o2oSelectPopupCardCategory$1 = "服务分类", o2oSelectPopupCardNamePlaceholder$1 = "请输入服务名称", o2oSelectContentTips$1 = "所选服务服务不能少于1个", showTitle$1 = "显示标题", searchStyle$1 = "搜索样式", borderStyle$1 = "边框类型", searchPlaceholder$1 = "搜索内容", goodsFixedPrice$1 = "指定会员价", searchContent$1 = "搜索内容", technicianSelectPopupCardName$1 = "师傅名称", technicianSelectPopupCardMobile$1 = "手机号", technicianSelectPopupCardNamePlaceholder$1 = "请输入师傅名称", technicianSelectPopupCardMobilePlaceholder$1 = "请输入手机号", technicianSelectPopupCardInfo$1 = "师傅信息", technicianSelectPopupCardSeniority$1 = "工龄", technicianSelectPopupCardSex$1 = "性别", technicianSelectContentTips$1 = "所选师傅不能少于1个", o2oGoodsSelectContentPlaceholder$1 = "请选择服务分类", less = "收起", selectTag = "选择标签", tagId = "标签ID", tagName = "标签名称", tagColor = "标签颜色", cancel$2 = "取消", confirm$2 = "确认", technicianInfo = "人员信息", shop = "所属机构", orderStatus = "工单状态", selectTechnican = "选择师傅", emptyData$1 = "暂无数据", invoiceInfo = "发票信息", invoiceNumber = "发票编号", invoiceType = "发票类型", invoiceMoney = "发票金额", invoiceTime = "开票时间", contentName = "开票内容", headerType = "发票抬头类型", headerName = "企业名称", taxNumber = "纳税人识别号", telephone = "电话", address = "地址", bankName = "开户银行", bankCardNumber = "银行账号", status$2 = "发票状态", toInvoice = "待开票", invoiced = "已开票", invoiceEmpty = "暂无发票信息", individual = "个人", company = "企业", invoiceContent = "开票内容", bank_name = "开户银行", bank_card_number = "银行账号", applicationNumber = "发票编号", customerName = "客户名称", taxpayerId = "纳税人识别号", invoiceAmount = "开票金额", applicationTime = "申请时间", notInvoiced = "未开票", email = "电子邮箱", orderMoney = "订单金额", rankSelectPopupSelectRankButton = "选择榜单", defaultGoodsSelect = "默认", goodsSelectPopupStock = "库存", goodsSelectPopupGoodsStatusPlaceholder = "请选择商品状态", goodsSelectPopupGoodsPointUnit = "积分", goodsSelectPopupGoodsPriceUnit = "元", goodsTextColor = "文字颜色", textColor = "标题颜色", subTextColor = "副标题颜色", wayPlaceholder = "虚拟商品和实物商品只能选择其中一个类型，请重新选择", goodsStyle = "商品样式", goodsBgColor = "商品背景", goodsNameColor = "商品名称", goodsPriceColor = "销售价", goodsBtnText = "文本", goodsBtnTextPlaceholder = "请输入按钮文字", goodsSaleColor = "商品销量", goodsBtnColor = "按钮背景", goodsNumColor = "已兑人数", goodsBuyBtn = "购买按钮", goodsShowContent = "显示内容", goodsBtnResult = "按钮效果", goodsBtnIsShow = "是否显示", goodsCartIncident = "点击事件", goodsAddCart = "加入购物车", goodsBtnStyle = "样式", goodsSaleNum = "商品销量", goodsDetail = "商品详情", goodsRounded = "圆角", fenxiaoCommissionPriceColor = "分销佣金", goodsCategoryPlaceholder = "请选择商品分类", goodsPlaceholder = "请选择商品", goodsIsBold = "是否加粗", goodsLabel = "商品标签", headStyle1 = "样式1", headStyle2 = "样式2", headStyle3 = "样式3", headStyle4 = "样式4", goodsData = "商品数据", sortWay = "排序", sales = "销量", price = "价格", manyGoodsListAroundRadius = "图片圆角", manyGoodsListCategoryName = "分类名称", manyGoodsListSubTitle = "副标题", manyGoodsLisAddItem = "添加一个多商品组", couponData = "优惠券数据", couponContent = "优惠券内容", couponTitle = "标题", couponTitlePlaceholder = "请输入标题", couponSubTitle = "副标题", couponSubTitlePlaceholder = "请输入副标题", selectCoupon = "选择优惠券", allSources = "全部", couponNum = "优惠券数量", couponPlaceholder = "请选择优惠券", couponBtnText = "按钮文字", couponBtnTextPlaceholder = "请输入按钮文字", couponTitleStyle = "标题样式", couponTitleColor = "标题颜色", couponSubTitleColor = "副标题颜色", couponItemStyle = "优惠券项样式", couponMoney = "金额颜色", manyGoodsListCategorySet = "分组设置", manyGoodsListSourceDiy = "自定义", manyGoodsListSourceCategory = "商品分类", goodsSet = "商品设置", goodsSearchSet = "搜索设置", goodsSearchText = "搜索内容", goodsSearchTextPlaceholder = "请输入搜索内容", shopMemberInfoComponentUidTextColor = "编号颜色", shopMemberInfoComponentAccountTextColor = "账户颜色", shopMemberInfoComponentAccount = "账号信息", shopGoodsRecommendComponentTag = "标签", shopGoodsRecommendComponentTagColor = "标签颜色", shopGoodsRecommendComponentTagPlaceholder = "请输入标签内容", shopGoodsRecommendComponentButtonBorderColor = "按钮边框颜色", carouselStyle = "轮播样式", recommendIndicatorStyle = "指示器设置", recommendIndicatorColor = "常规颜色", recommendIndicatorActiveColor = "选中颜色", activeCubeBlockContent = "板块内容", bgImage = "背景图片", rankingTitleIcon = "图标", rankSelect = "榜单选择", rankName = "榜单名称", rankNamePlaceholder = "请输入榜单名称", showGoodsNum = "榜单商品数量", goodsSourceName = "商品来源", ruleTypeName = "排序规则", rankTypeName = "排行周期", rankSelectPopupAfterTip = "个榜单", rankSelectPopupGoodsMinTip = "所选榜单数量不能少于", rankSelectPopupGoodsMaxTip = "所选榜单数量不能超过", rankingTitleImage = "头部图片", rankingSubTitle = "副标题", rankingSubTitleTextColor = "副标题颜色", rankTextColor = "名称颜色", rankingSubTitleLink = "副标题链接", listFrameColor = "背景颜色", topRounded = "上圆角", bottomRounded = "下圆角", imageRounded = "图片圆角", rankingStyle = "板块样式", styleRecommend = "风格推荐", countDownStyle = "倒计时样式", newcomerNumberColor = "数字颜色", newcomerNumberBg = "数字背景色", newcomerOtherColor = "文字颜色", goodsCategorySelectContentName = "分类名称", goodsCategorySelectContentImage = "分类图片", goodsCategorySelectContentPlaceholder = "请选择商品分类", couponSelectContentTitle = "优惠券名称", couponSelectContentTitlePlaceholder = "请输入优惠券名称", couponSelectContentType = "类型", couponSelectContentPrice = "面值", couponSelectContentThreshold = "使用门槛", couponSelectContentTips = "请选择优惠券", pointExchangeSelectContentTitle = "商品名称", pointExchangeSelectContentTitlePlaceholder = "请输入商品名称", pointExchangeSelectContentGoodsInfo = "商品信息", pointExchangeSelectContentPrice = "兑换价格", pointExchangeSelectContentPointUnit = "积分", pointExchangeSelectContentPriceUnit = "元", pointExchangeSelectContentRedeemedAndSurplus = "已兑/剩余", pointExchangeSelectContentTips = "请选择积分商品", categoryName = "分类名称", categoryImage = "分类图片", common$1 = {
  goodsSelectPopupSelectGoodsButton: goodsSelectPopupSelectGoodsButton$1,
  goodsSelectPopupSelect: goodsSelectPopupSelect$1,
  goodsSelectPopupPiece: goodsSelectPopupPiece$1,
  goodsSelectPopupSelectGoodsDialog: goodsSelectPopupSelectGoodsDialog$1,
  goodsSelectPopupAllGoods: goodsSelectPopupAllGoods$1,
  goodsSelectPopupSelectedGoods: goodsSelectPopupSelectedGoods$1,
  goodsSelectPopupGoodsName: goodsSelectPopupGoodsName$1,
  goodsSelectPopupGoodsNamePlaceholder: goodsSelectPopupGoodsNamePlaceholder$1,
  goodsSelectPopupGoodsCategory: goodsSelectPopupGoodsCategory$1,
  goodsSelectPopupGoodsCategoryPlaceholder: goodsSelectPopupGoodsCategoryPlaceholder$1,
  goodsSelectPopupGoodsType: goodsSelectPopupGoodsType$1,
  goodsSelectPopupGoodsTypePlaceholder: goodsSelectPopupGoodsTypePlaceholder$1,
  goodsSelectPopupGoodsInfo: goodsSelectPopupGoodsInfo$1,
  goodsSelectPopupPrice: goodsSelectPopupPrice$1,
  goodsSelectPopupSaleNum: goodsSelectPopupSaleNum$1,
  goodsSelectPopupBeforeTip: goodsSelectPopupBeforeTip$1,
  goodsSelectPopupAfterTip: goodsSelectPopupAfterTip$1,
  goodsSelectPopupClearGoods: goodsSelectPopupClearGoods$1,
  goodsSelectPopupGoodsMinTip: goodsSelectPopupGoodsMinTip$1,
  goodsSelectPopupGoodsMaxTip: goodsSelectPopupGoodsMaxTip$1,
  o2oGoodsCategorySelectContentName: o2oGoodsCategorySelectContentName$1,
  o2oGoodsCategorySelectContentImage: o2oGoodsCategorySelectContentImage$1,
  o2oSelectPopupCardInfo: o2oSelectPopupCardInfo$1,
  o2oSelectPopupCardPrice: o2oSelectPopupCardPrice$1,
  o2oSelectPopupCardSaleNum: o2oSelectPopupCardSaleNum$1,
  o2oSelectPopupCardName: o2oSelectPopupCardName$1,
  o2oSelectPopupCardCategory: o2oSelectPopupCardCategory$1,
  o2oSelectPopupCardNamePlaceholder: o2oSelectPopupCardNamePlaceholder$1,
  o2oSelectContentTips: o2oSelectContentTips$1,
  showTitle: showTitle$1,
  searchStyle: searchStyle$1,
  borderStyle: borderStyle$1,
  searchPlaceholder: searchPlaceholder$1,
  goodsFixedPrice: goodsFixedPrice$1,
  searchContent: searchContent$1,
  technicianSelectPopupCardName: technicianSelectPopupCardName$1,
  technicianSelectPopupCardMobile: technicianSelectPopupCardMobile$1,
  technicianSelectPopupCardNamePlaceholder: technicianSelectPopupCardNamePlaceholder$1,
  technicianSelectPopupCardMobilePlaceholder: technicianSelectPopupCardMobilePlaceholder$1,
  technicianSelectPopupCardInfo: technicianSelectPopupCardInfo$1,
  technicianSelectPopupCardSeniority: technicianSelectPopupCardSeniority$1,
  technicianSelectPopupCardSex: technicianSelectPopupCardSex$1,
  technicianSelectContentTips: technicianSelectContentTips$1,
  o2oGoodsSelectContentPlaceholder: o2oGoodsSelectContentPlaceholder$1,
  less,
  selectTag,
  tagId,
  tagName,
  tagColor,
  cancel: cancel$2,
  confirm: confirm$2,
  technicianInfo,
  shop,
  orderStatus,
  selectTechnican,
  emptyData: emptyData$1,
  invoiceInfo,
  invoiceNumber,
  invoiceType,
  invoiceMoney,
  invoiceTime,
  contentName,
  headerType,
  headerName,
  taxNumber,
  telephone,
  address,
  bankName,
  bankCardNumber,
  status: status$2,
  toInvoice,
  invoiced,
  invoiceEmpty,
  individual,
  company,
  invoiceContent,
  bank_name,
  bank_card_number,
  applicationNumber,
  customerName,
  taxpayerId,
  invoiceAmount,
  applicationTime,
  notInvoiced,
  email,
  orderMoney,
  rankSelectPopupSelectRankButton,
  defaultGoodsSelect,
  goodsSelectPopupStock,
  goodsSelectPopupGoodsStatusPlaceholder,
  goodsSelectPopupGoodsPointUnit,
  goodsSelectPopupGoodsPriceUnit,
  goodsTextColor,
  textColor,
  subTextColor,
  wayPlaceholder,
  goodsStyle,
  goodsBgColor,
  goodsNameColor,
  goodsPriceColor,
  goodsBtnText,
  goodsBtnTextPlaceholder,
  goodsSaleColor,
  goodsBtnColor,
  goodsNumColor,
  goodsBuyBtn,
  goodsShowContent,
  goodsBtnResult,
  goodsBtnIsShow,
  goodsCartIncident,
  goodsAddCart,
  goodsBtnStyle,
  goodsSaleNum,
  goodsDetail,
  goodsRounded,
  fenxiaoCommissionPriceColor,
  goodsCategoryPlaceholder,
  goodsPlaceholder,
  goodsIsBold,
  goodsLabel,
  headStyle1,
  headStyle2,
  headStyle3,
  headStyle4,
  goodsData,
  sortWay,
  default: "综合",
  sales,
  price,
  manyGoodsListAroundRadius,
  manyGoodsListCategoryName,
  manyGoodsListSubTitle,
  manyGoodsLisAddItem,
  couponData,
  couponContent,
  couponTitle,
  couponTitlePlaceholder,
  couponSubTitle,
  couponSubTitlePlaceholder,
  selectCoupon,
  allSources,
  couponNum,
  couponPlaceholder,
  couponBtnText,
  couponBtnTextPlaceholder,
  couponTitleStyle,
  couponTitleColor,
  couponSubTitleColor,
  couponItemStyle,
  couponMoney,
  manyGoodsListCategorySet,
  manyGoodsListSourceDiy,
  manyGoodsListSourceCategory,
  goodsSet,
  goodsSearchSet,
  goodsSearchText,
  goodsSearchTextPlaceholder,
  shopMemberInfoComponentUidTextColor,
  shopMemberInfoComponentAccountTextColor,
  shopMemberInfoComponentAccount,
  shopGoodsRecommendComponentTag,
  shopGoodsRecommendComponentTagColor,
  shopGoodsRecommendComponentTagPlaceholder,
  shopGoodsRecommendComponentButtonBorderColor,
  carouselStyle,
  recommendIndicatorStyle,
  recommendIndicatorColor,
  recommendIndicatorActiveColor,
  activeCubeBlockContent,
  bgImage,
  rankingTitleIcon,
  rankSelect,
  rankName,
  rankNamePlaceholder,
  showGoodsNum,
  goodsSourceName,
  ruleTypeName,
  rankTypeName,
  rankSelectPopupAfterTip,
  rankSelectPopupGoodsMinTip,
  rankSelectPopupGoodsMaxTip,
  rankingTitleImage,
  rankingSubTitle,
  rankingSubTitleTextColor,
  rankTextColor,
  rankingSubTitleLink,
  listFrameColor,
  topRounded,
  bottomRounded,
  imageRounded,
  rankingStyle,
  styleRecommend,
  countDownStyle,
  newcomerNumberColor,
  newcomerNumberBg,
  newcomerOtherColor,
  goodsCategorySelectContentName,
  goodsCategorySelectContentImage,
  goodsCategorySelectContentPlaceholder,
  couponSelectContentTitle,
  couponSelectContentTitlePlaceholder,
  couponSelectContentType,
  couponSelectContentPrice,
  couponSelectContentThreshold,
  couponSelectContentTips,
  pointExchangeSelectContentTitle,
  pointExchangeSelectContentTitlePlaceholder,
  pointExchangeSelectContentGoodsInfo,
  pointExchangeSelectContentPrice,
  pointExchangeSelectContentPointUnit,
  pointExchangeSelectContentPriceUnit,
  pointExchangeSelectContentRedeemedAndSurplus,
  pointExchangeSelectContentTips,
  categoryName,
  categoryImage
}, __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  activeCubeBlockContent,
  address,
  allSources,
  applicationNumber,
  applicationTime,
  bankCardNumber,
  bankName,
  bank_card_number,
  bank_name,
  bgImage,
  borderStyle: borderStyle$1,
  bottomRounded,
  cancel: cancel$2,
  carouselStyle,
  categoryImage,
  categoryName,
  company,
  confirm: confirm$2,
  contentName,
  countDownStyle,
  couponBtnText,
  couponBtnTextPlaceholder,
  couponContent,
  couponData,
  couponItemStyle,
  couponMoney,
  couponNum,
  couponPlaceholder,
  couponSelectContentPrice,
  couponSelectContentThreshold,
  couponSelectContentTips,
  couponSelectContentTitle,
  couponSelectContentTitlePlaceholder,
  couponSelectContentType,
  couponSubTitle,
  couponSubTitleColor,
  couponSubTitlePlaceholder,
  couponTitle,
  couponTitleColor,
  couponTitlePlaceholder,
  couponTitleStyle,
  customerName,
  default: common$1,
  defaultGoodsSelect,
  email,
  emptyData: emptyData$1,
  fenxiaoCommissionPriceColor,
  goodsAddCart,
  goodsBgColor,
  goodsBtnColor,
  goodsBtnIsShow,
  goodsBtnResult,
  goodsBtnStyle,
  goodsBtnText,
  goodsBtnTextPlaceholder,
  goodsBuyBtn,
  goodsCartIncident,
  goodsCategoryPlaceholder,
  goodsCategorySelectContentImage,
  goodsCategorySelectContentName,
  goodsCategorySelectContentPlaceholder,
  goodsData,
  goodsDetail,
  goodsFixedPrice: goodsFixedPrice$1,
  goodsIsBold,
  goodsLabel,
  goodsNameColor,
  goodsNumColor,
  goodsPlaceholder,
  goodsPriceColor,
  goodsRounded,
  goodsSaleColor,
  goodsSaleNum,
  goodsSearchSet,
  goodsSearchText,
  goodsSearchTextPlaceholder,
  goodsSelectPopupAfterTip: goodsSelectPopupAfterTip$1,
  goodsSelectPopupAllGoods: goodsSelectPopupAllGoods$1,
  goodsSelectPopupBeforeTip: goodsSelectPopupBeforeTip$1,
  goodsSelectPopupClearGoods: goodsSelectPopupClearGoods$1,
  goodsSelectPopupGoodsCategory: goodsSelectPopupGoodsCategory$1,
  goodsSelectPopupGoodsCategoryPlaceholder: goodsSelectPopupGoodsCategoryPlaceholder$1,
  goodsSelectPopupGoodsInfo: goodsSelectPopupGoodsInfo$1,
  goodsSelectPopupGoodsMaxTip: goodsSelectPopupGoodsMaxTip$1,
  goodsSelectPopupGoodsMinTip: goodsSelectPopupGoodsMinTip$1,
  goodsSelectPopupGoodsName: goodsSelectPopupGoodsName$1,
  goodsSelectPopupGoodsNamePlaceholder: goodsSelectPopupGoodsNamePlaceholder$1,
  goodsSelectPopupGoodsPointUnit,
  goodsSelectPopupGoodsPriceUnit,
  goodsSelectPopupGoodsStatusPlaceholder,
  goodsSelectPopupGoodsType: goodsSelectPopupGoodsType$1,
  goodsSelectPopupGoodsTypePlaceholder: goodsSelectPopupGoodsTypePlaceholder$1,
  goodsSelectPopupPiece: goodsSelectPopupPiece$1,
  goodsSelectPopupPrice: goodsSelectPopupPrice$1,
  goodsSelectPopupSaleNum: goodsSelectPopupSaleNum$1,
  goodsSelectPopupSelect: goodsSelectPopupSelect$1,
  goodsSelectPopupSelectGoodsButton: goodsSelectPopupSelectGoodsButton$1,
  goodsSelectPopupSelectGoodsDialog: goodsSelectPopupSelectGoodsDialog$1,
  goodsSelectPopupSelectedGoods: goodsSelectPopupSelectedGoods$1,
  goodsSelectPopupStock,
  goodsSet,
  goodsShowContent,
  goodsSourceName,
  goodsStyle,
  goodsTextColor,
  headStyle1,
  headStyle2,
  headStyle3,
  headStyle4,
  headerName,
  headerType,
  imageRounded,
  individual,
  invoiceAmount,
  invoiceContent,
  invoiceEmpty,
  invoiceInfo,
  invoiceMoney,
  invoiceNumber,
  invoiceTime,
  invoiceType,
  invoiced,
  less,
  listFrameColor,
  manyGoodsLisAddItem,
  manyGoodsListAroundRadius,
  manyGoodsListCategoryName,
  manyGoodsListCategorySet,
  manyGoodsListSourceCategory,
  manyGoodsListSourceDiy,
  manyGoodsListSubTitle,
  newcomerNumberBg,
  newcomerNumberColor,
  newcomerOtherColor,
  notInvoiced,
  o2oGoodsCategorySelectContentImage: o2oGoodsCategorySelectContentImage$1,
  o2oGoodsCategorySelectContentName: o2oGoodsCategorySelectContentName$1,
  o2oGoodsSelectContentPlaceholder: o2oGoodsSelectContentPlaceholder$1,
  o2oSelectContentTips: o2oSelectContentTips$1,
  o2oSelectPopupCardCategory: o2oSelectPopupCardCategory$1,
  o2oSelectPopupCardInfo: o2oSelectPopupCardInfo$1,
  o2oSelectPopupCardName: o2oSelectPopupCardName$1,
  o2oSelectPopupCardNamePlaceholder: o2oSelectPopupCardNamePlaceholder$1,
  o2oSelectPopupCardPrice: o2oSelectPopupCardPrice$1,
  o2oSelectPopupCardSaleNum: o2oSelectPopupCardSaleNum$1,
  orderMoney,
  orderStatus,
  pointExchangeSelectContentGoodsInfo,
  pointExchangeSelectContentPointUnit,
  pointExchangeSelectContentPrice,
  pointExchangeSelectContentPriceUnit,
  pointExchangeSelectContentRedeemedAndSurplus,
  pointExchangeSelectContentTips,
  pointExchangeSelectContentTitle,
  pointExchangeSelectContentTitlePlaceholder,
  price,
  rankName,
  rankNamePlaceholder,
  rankSelect,
  rankSelectPopupAfterTip,
  rankSelectPopupGoodsMaxTip,
  rankSelectPopupGoodsMinTip,
  rankSelectPopupSelectRankButton,
  rankTextColor,
  rankTypeName,
  rankingStyle,
  rankingSubTitle,
  rankingSubTitleLink,
  rankingSubTitleTextColor,
  rankingTitleIcon,
  rankingTitleImage,
  recommendIndicatorActiveColor,
  recommendIndicatorColor,
  recommendIndicatorStyle,
  ruleTypeName,
  sales,
  searchContent: searchContent$1,
  searchPlaceholder: searchPlaceholder$1,
  searchStyle: searchStyle$1,
  selectCoupon,
  selectTag,
  selectTechnican,
  shop,
  shopGoodsRecommendComponentButtonBorderColor,
  shopGoodsRecommendComponentTag,
  shopGoodsRecommendComponentTagColor,
  shopGoodsRecommendComponentTagPlaceholder,
  shopMemberInfoComponentAccount,
  shopMemberInfoComponentAccountTextColor,
  shopMemberInfoComponentUidTextColor,
  showGoodsNum,
  showTitle: showTitle$1,
  sortWay,
  status: status$2,
  styleRecommend,
  subTextColor,
  tagColor,
  tagId,
  tagName,
  taxNumber,
  taxpayerId,
  technicianInfo,
  technicianSelectContentTips: technicianSelectContentTips$1,
  technicianSelectPopupCardInfo: technicianSelectPopupCardInfo$1,
  technicianSelectPopupCardMobile: technicianSelectPopupCardMobile$1,
  technicianSelectPopupCardMobilePlaceholder: technicianSelectPopupCardMobilePlaceholder$1,
  technicianSelectPopupCardName: technicianSelectPopupCardName$1,
  technicianSelectPopupCardNamePlaceholder: technicianSelectPopupCardNamePlaceholder$1,
  technicianSelectPopupCardSeniority: technicianSelectPopupCardSeniority$1,
  technicianSelectPopupCardSex: technicianSelectPopupCardSex$1,
  telephone,
  textColor,
  toInvoice,
  topRounded,
  wayPlaceholder
}, Symbol.toStringTag, { value: "Module" })), goodsSelectPopupSelectGoodsButton = "选择项目", goodsSelectPopupSelect = "已选", goodsSelectPopupPiece = "个", goodsSelectPopupSelectGoodsDialog = "项目选择", goodsSelectPopupAllGoods = "全部项目", goodsSelectPopupSelectedGoods = "已选项目", goodsSelectPopupGoodsName = "目名称", goodsSelectPopupGoodsNamePlaceholder = "请输入项目名称", goodsSelectPopupGoodsCategory = "项目分类", goodsSelectPopupGoodsCategoryPlaceholder = "全部", goodsSelectPopupGoodsType = "项目类型", goodsSelectPopupGoodsTypePlaceholder = "请选择项目类型", goodsSelectPopupGoodsInfo = "项目", goodsSelectPopupPrice = "价格", goodsSelectPopupSaleNum = "销量", goodsSelectPopupBeforeTip = "已选择", goodsSelectPopupAfterTip = "个项目", goodsSelectPopupClearGoods = "取消选择", goodsSelectPopupGoodsMinTip = "所选项目数量不能少于", goodsSelectPopupGoodsMaxTip = "所选项目数量不能超过", o2oGoodsCategorySelectContentName = "分类名称", o2oGoodsCategorySelectContentImage = "分类图片", o2oSelectPopupCardInfo = "项目信息", o2oSelectPopupCardPrice = "销售价", o2oSelectPopupCardSaleNum = "销量", o2oSelectPopupCardName = "项目名称", o2oSelectPopupCardCategory = "项目分类", o2oSelectPopupCardNamePlaceholder = "请输入项目名称", o2oSelectContentTips = "所选服务项目不能少于1个", showTitle = "显示标题", searchStyle = "搜索样式", borderStyle = "边框类型", searchPlaceholder = "搜索内容", goodsFixedPrice = "指定会员价", searchContent = "搜索内容", technicianSelectPopupCardName = "技师名称", technicianSelectPopupCardMobile = "手机号", technicianSelectPopupCardNamePlaceholder = "请输入技师名称", technicianSelectPopupCardMobilePlaceholder = "请输入手机号", technicianSelectPopupCardInfo = "技师信息", technicianSelectPopupCardSeniority = "工龄", technicianSelectPopupCardSex = "性别", technicianSelectContentTips = "所选技师不能少于1个", o2oGoodsSelectContentPlaceholder = "请选择项目分类", common = {
  goodsSelectPopupSelectGoodsButton,
  goodsSelectPopupSelect,
  goodsSelectPopupPiece,
  goodsSelectPopupSelectGoodsDialog,
  goodsSelectPopupAllGoods,
  goodsSelectPopupSelectedGoods,
  goodsSelectPopupGoodsName,
  goodsSelectPopupGoodsNamePlaceholder,
  goodsSelectPopupGoodsCategory,
  goodsSelectPopupGoodsCategoryPlaceholder,
  goodsSelectPopupGoodsType,
  goodsSelectPopupGoodsTypePlaceholder,
  goodsSelectPopupGoodsInfo,
  goodsSelectPopupPrice,
  goodsSelectPopupSaleNum,
  goodsSelectPopupBeforeTip,
  goodsSelectPopupAfterTip,
  goodsSelectPopupClearGoods,
  goodsSelectPopupGoodsMinTip,
  goodsSelectPopupGoodsMaxTip,
  o2oGoodsCategorySelectContentName,
  o2oGoodsCategorySelectContentImage,
  o2oSelectPopupCardInfo,
  o2oSelectPopupCardPrice,
  o2oSelectPopupCardSaleNum,
  o2oSelectPopupCardName,
  o2oSelectPopupCardCategory,
  o2oSelectPopupCardNamePlaceholder,
  o2oSelectContentTips,
  showTitle,
  searchStyle,
  borderStyle,
  searchPlaceholder,
  goodsFixedPrice,
  searchContent,
  technicianSelectPopupCardName,
  technicianSelectPopupCardMobile,
  technicianSelectPopupCardNamePlaceholder,
  technicianSelectPopupCardMobilePlaceholder,
  technicianSelectPopupCardInfo,
  technicianSelectPopupCardSeniority,
  technicianSelectPopupCardSex,
  technicianSelectContentTips,
  o2oGoodsSelectContentPlaceholder
}, __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  borderStyle,
  default: common,
  goodsFixedPrice,
  goodsSelectPopupAfterTip,
  goodsSelectPopupAllGoods,
  goodsSelectPopupBeforeTip,
  goodsSelectPopupClearGoods,
  goodsSelectPopupGoodsCategory,
  goodsSelectPopupGoodsCategoryPlaceholder,
  goodsSelectPopupGoodsInfo,
  goodsSelectPopupGoodsMaxTip,
  goodsSelectPopupGoodsMinTip,
  goodsSelectPopupGoodsName,
  goodsSelectPopupGoodsNamePlaceholder,
  goodsSelectPopupGoodsType,
  goodsSelectPopupGoodsTypePlaceholder,
  goodsSelectPopupPiece,
  goodsSelectPopupPrice,
  goodsSelectPopupSaleNum,
  goodsSelectPopupSelect,
  goodsSelectPopupSelectGoodsButton,
  goodsSelectPopupSelectGoodsDialog,
  goodsSelectPopupSelectedGoods,
  o2oGoodsCategorySelectContentImage,
  o2oGoodsCategorySelectContentName,
  o2oGoodsSelectContentPlaceholder,
  o2oSelectContentTips,
  o2oSelectPopupCardCategory,
  o2oSelectPopupCardInfo,
  o2oSelectPopupCardName,
  o2oSelectPopupCardNamePlaceholder,
  o2oSelectPopupCardPrice,
  o2oSelectPopupCardSaleNum,
  searchContent,
  searchPlaceholder,
  searchStyle,
  showTitle,
  technicianSelectContentTips,
  technicianSelectPopupCardInfo,
  technicianSelectPopupCardMobile,
  technicianSelectPopupCardMobilePlaceholder,
  technicianSelectPopupCardName,
  technicianSelectPopupCardNamePlaceholder,
  technicianSelectPopupCardSeniority,
  technicianSelectPopupCardSex
}, Symbol.toStringTag, { value: "Module" })), __variableDynamicImportRuntimeHelper = (r, s) => {
  const i = r[s];
  return i ? typeof i == "function" ? i() : Promise.resolve(i) : new Promise((a, c) => {
    (typeof queueMicrotask == "function" ? queueMicrotask : setTimeout)(c.bind(null, new Error("Unknown variable dynamic import: " + s)));
  });
};
let prodManifests = {}, installedAddonKeys = [], prodReady = !1, prodInitPromise = null;
const addonModuleCache = {}, ADMIN_PREFIX = "/admin";
function adminUrl(r) {
  return !r || r.startsWith("http") || r.startsWith("/admin/") ? r : r.startsWith("/assets/") ? `${ADMIN_PREFIX}${r}` : r.startsWith("./") ? `${ADMIN_PREFIX}/assets/addons/${r.slice(2)}` : `${ADMIN_PREFIX}/${r.replace(/^\//, "")}`;
}
function addonAssetUrl(r, ...s) {
  const i = ["assets", "addons", r, ...s].join("/").replace(/\/+/g, "/");
  return `${ADMIN_PREFIX}/${i}`;
}
function resolveLangFile(r, s) {
  if (s === "/")
    return "index";
  let i = s.replace(/^(\/admin\/|\/site\/|\/)/, "").replace(/\.vue$/, "");
  return i.startsWith("views/") && (i = i.slice(6)), r && i === r && (i = "index"), i.replaceAll("/", ".");
}
function resolveRouteAddon(r) {
  if (r.meta.addon)
    return String(r.meta.addon);
  for (let s = r.matched.length - 1; s >= 0; s--) {
    const i = r.matched[s].meta.addon;
    if (i)
      return String(i);
  }
  return "";
}
function resolveRouteView(r) {
  if (r.meta.view)
    return String(r.meta.view);
  for (let s = r.matched.length - 1; s >= 0; s--) {
    const i = r.matched[s].meta.view;
    if (i)
      return String(i);
  }
  return r.path;
}
function unwrapLangPack(r) {
  if (!r || typeof r != "object")
    return {};
  const s = r;
  if (s.default && typeof s.default == "object")
    return unwrapLangPack(s.default);
  const i = {};
  for (const [a, c] of Object.entries(s))
    a === "default" || a === "__esModule" || typeof c == "string" && (i[a] = c);
  return Object.keys(i).length ? i : s;
}
function flattenLangPack(r, s) {
  const i = {};
  for (const [a, c] of Object.entries(s))
    typeof c == "string" && (i[`${r}.${a}`] = c, r === "common" && (i[a] = c));
  return i;
}
function inferAddonFromPath(r, s) {
  const a = r.replace(/^(\/admin\/|\/site\/|\/)/, "").split("/").filter(Boolean)[0];
  return a && (s != null && s.length ? s : getInstalledAddonKeys()).includes(a) ? a : "";
}
async function isAddonEntryAvailable(r) {
  try {
    const s = await fetch(adminUrl(`/assets/addons/${r}/index.js`), { method: "HEAD" });
    return s.ok ? !(s.headers.get("content-type") || "").toLowerCase().includes("text/html") : !1;
  } catch {
    return !1;
  }
}
function isAddonInstalled(r) {
  return !!r && getInstalledAddonKeys().includes(r);
}
async function loadAddonModule(r) {
  return r in addonModuleCache || (addonModuleCache[r] = (async () => {
    try {
      return await import(adminUrl(`/assets/addons/${r}/index.js?_t=${Date.now()}`));
    } catch {
      return null;
    }
  })()), addonModuleCache[r];
}
function clearAddonModuleCache() {
  for (const r of Object.keys(addonModuleCache))
    delete addonModuleCache[r];
}
function isAddonProdReady() {
  return prodReady;
}
async function ensureAddonProdReady() {
  prodReady || await initAddonManifests();
}
async function initAddonManifests(r) {
  return prodInitPromise || (prodInitPromise = (async () => {
    prodManifests = {}, installedAddonKeys = [];
    let s = r;
    if (!(s != null && s.length))
      try {
        const a = adminUrl(`/assets/addons/index.json?_t=${Date.now()}`), c = await fetch(a);
        if (c.ok) {
          const u = await c.json();
          s = Array.isArray(u.keys) ? u.keys : [];
          const l = u.manifests;
          if (l)
            for (const [p, d] of Object.entries(l))
              prodManifests[p] = d;
        }
      } catch {
        s = [];
      }
    const i = [];
    for (const a of s || []) {
      if (prodManifests[a]) {
        await isAddonEntryAvailable(a) ? i.push(a) : delete prodManifests[a];
        continue;
      }
      if (await isAddonEntryAvailable(a)) {
        i.push(a);
        try {
          const c = adminUrl(`/assets/addons/${a}/manifest.json?_t=${Date.now()}`), u = await fetch(c);
          u.ok && (prodManifests[a] = await u.json());
        } catch {
        }
      }
    }
    installedAddonKeys = i, prodReady = !0;
  })(), prodInitPromise);
}
function getInstalledAddonKeys() {
  return installedAddonKeys.length ? installedAddonKeys : Object.keys(prodManifests);
}
function getProdManifests() {
  return prodManifests;
}
async function preloadAllAddonLangs(r) {
  prodReady || await initAddonManifests();
  for (const s of getInstalledAddonKeys())
    try {
      const i = await loadAddonModule(s);
      if (!i)
        continue;
      const a = i.langs;
      if (!a)
        continue;
      for (const [c, u] of Object.entries(a)) {
        const l = {};
        for (const [p, d] of Object.entries(u || {}))
          Object.assign(l, flattenLangPack(p, unwrapLangPack(d)));
        Object.keys(l).length && r(c, l);
      }
    } catch {
    }
}
function registerAddonManifest(r) {
  prodManifests[r.key] = r, prodReady = !0;
}
async function loadAddonLang(r, s, i) {
  var c;
  if (!1)
    try {
    } catch {
    }
  prodReady || await initAddonManifests();
  try {
    const u = await loadAddonModule(r);
    if (u) {
      const l = u.langs, p = (c = l == null ? void 0 : l[s]) == null ? void 0 : c[i], d = unwrapLangPack(p);
      if (Object.keys(d).length)
        return d;
    }
  } catch {
  }
  const a = addonAssetUrl(r, "lang", s, `${i}.json`);
  try {
    const u = await fetch(a);
    if (u.ok)
      return await u.json();
  } catch {
  }
  return {};
}
class Language {
  //已加载的语言
  constructor(s) {
    z(this, "i18n");
    z(this, "loadLocale", []);
    this.i18n = s;
  }
  /**
   *
   * @param locale 设置语言
   */
  setI18nLanguage(s) {
    this.i18n.mode === "legacy" ? this.i18n.global.locale = s : this.i18n.global.locale = s;
    let i = document.querySelector("html");
    i && i.setAttribute("lang", s);
  }
  /**
   * 加载语言包
   * @param app
   * @param path
   * @param locale
   * @returns
   */
  async loadLocaleMessages(s, i, a) {
    try {
      s || (s = inferAddonFromPath(i));
      const c = resolveLangFile(s, i);
      let u = {};
      s ? u = await loadAddonLang(s, a, c) : u = (await __variableDynamicImportRuntimeHelper(/* @__PURE__ */ Object.assign({ "../app/lang/en/403.json": () => import("./403-4bc122af.js"), "../app/lang/en/auth.menu.json": () => import("./auth.menu-f5062c22.js"), "../app/lang/en/index.json": () => import("./index-c33bb386.js"), "../app/lang/en/login.json": () => import("./login-8bac8312.js"), "../app/lang/en/member.member.json": () => import("./member.member-64cd29d1.js"), "../app/lang/en/user.center.json": () => import("./user.center-78470141.js"), "../app/lang/zh-cn/403.json": () => import("./403-afb5f475.js"), "../app/lang/zh-cn/app.authorize.json": () => import("./app.authorize-7701e564.js"), "../app/lang/zh-cn/app.index.json": () => import("./app.index-ffd57c14.js"), "../app/lang/zh-cn/app.store.json": () => import("./app.store-82fccf8d.js"), "../app/lang/zh-cn/app.upgrade.json": () => import("./app.upgrade-a5fc793d.js"), "../app/lang/zh-cn/auth.log.json": () => import("./auth.log-7ab49365.js"), "../app/lang/zh-cn/auth.menu.json": () => import("./auth.menu-11f8c5be.js"), "../app/lang/zh-cn/auth.role.json": () => import("./auth.role-c93ddff5.js"), "../app/lang/zh-cn/auth.site_menu.json": () => import("./auth.site_menu-8547ef11.js"), "../app/lang/zh-cn/auth.user.json": () => import("./auth.user-4b72de7c.js"), "../app/lang/zh-cn/channel.aliapp.access.json": () => import("./channel.aliapp.access-345ff291.js"), "../app/lang/zh-cn/channel.aliapp.config.json": () => import("./channel.aliapp.config-8ba784b4.js"), "../app/lang/zh-cn/channel.aliapp.course.json": () => import("./channel.aliapp.course-11a03e9a.js"), "../app/lang/zh-cn/channel.app.access.json": () => import("./channel.app.access-4967216b.js"), "../app/lang/zh-cn/channel.app.config.json": () => import("./channel.app.config-f92838ee.js"), "../app/lang/zh-cn/channel.app.version.json": () => import("./channel.app.version-801d7c33.js"), "../app/lang/zh-cn/channel.h5.config.json": () => import("./channel.h5.config-bb100e55.js"), "../app/lang/zh-cn/channel.pc.config.json": () => import("./channel.pc.config-bbe7313f.js"), "../app/lang/zh-cn/channel.weapp.access.json": () => import("./channel.weapp.access-f5b56b8d.js"), "../app/lang/zh-cn/channel.weapp.code.json": () => import("./channel.weapp.code-1597a17b.js"), "../app/lang/zh-cn/channel.weapp.config.json": () => import("./channel.weapp.config-62316f27.js"), "../app/lang/zh-cn/channel.weapp.course.json": () => import("./channel.weapp.course-46cdef05.js"), "../app/lang/zh-cn/channel.weapp.template.json": () => import("./channel.weapp.template-60f607e4.js"), "../app/lang/zh-cn/channel.wechat.access.json": () => import("./channel.wechat.access-3198d859.js"), "../app/lang/zh-cn/channel.wechat.config.json": () => import("./channel.wechat.config-149fe86d.js"), "../app/lang/zh-cn/channel.wechat.course.json": () => import("./channel.wechat.course-717abfc8.js"), "../app/lang/zh-cn/channel.wechat.keyword_reply_edit.json": () => import("./channel.wechat.keyword_reply_edit-736dea19.js"), "../app/lang/zh-cn/channel.wechat.menu.json": () => import("./channel.wechat.menu-08c01b06.js"), "../app/lang/zh-cn/channel.wechat.reply.json": () => import("./channel.wechat.reply-371557b9.js"), "../app/lang/zh-cn/channel.wechat.template.json": () => import("./channel.wechat.template-c7e0e856.js"), "../app/lang/zh-cn/decorate.preview.json": () => import("./decorate.preview-5f2765ef.js"), "../app/lang/zh-cn/dict.list.json": () => import("./dict.list-fdd911c6.js"), "../app/lang/zh-cn/diy.edit.json": () => import("./diy.edit-f5d8c6b1.js"), "../app/lang/zh-cn/diy.index.json": () => import("./diy.index-7d6c7cb2.js"), "../app/lang/zh-cn/diy.list.json": () => import("./diy.list-fb8d7f12.js"), "../app/lang/zh-cn/diy.member.json": () => import("./diy.member-7204bf61.js"), "../app/lang/zh-cn/diy.preview.json": () => import("./diy.preview-f8b42901.js"), "../app/lang/zh-cn/diy.route.json": () => import("./diy.route-51d664e7.js"), "../app/lang/zh-cn/diy.tabbar.json": () => import("./diy.tabbar-5a78137b.js"), "../app/lang/zh-cn/diy.tabbar_edit.json": () => import("./diy.tabbar_edit-1b67bdec.js"), "../app/lang/zh-cn/diy_form.edit.json": () => import("./diy_form.edit-5e849551.js"), "../app/lang/zh-cn/diy_form.list.json": () => import("./diy_form.list-8cc96e72.js"), "../app/lang/zh-cn/finance.account.json": () => import("./finance.account-3ebadbbb.js"), "../app/lang/zh-cn/finance.cash_out.json": () => import("./finance.cash_out-a5fc92d4.js"), "../app/lang/zh-cn/finance.offlinepay.json": () => import("./finance.offlinepay-5e4097af.js"), "../app/lang/zh-cn/finance.pay_detail.json": () => import("./finance.pay_detail-03e8534d.js"), "../app/lang/zh-cn/finance.pay_refund.json": () => import("./finance.pay_refund-33befe92.js"), "../app/lang/zh-cn/finance.refund_detail.json": () => import("./finance.refund_detail-4952f106.js"), "../app/lang/zh-cn/index.app_manage.json": () => import("./index.app_manage-8bfaebc1.js"), "../app/lang/zh-cn/index.index.json": () => import("./index.index-1daecdce.js"), "../app/lang/zh-cn/index.preview.json": () => import("./index.preview-969e67dd.js"), "../app/lang/zh-cn/index.store.json": () => import("./index.store-e2f6d3f6.js"), "../app/lang/zh-cn/login.json": () => import("./login-00d7722b.js"), "../app/lang/zh-cn/marketing.sign_config.json": () => import("./marketing.sign_config-62bde278.js"), "../app/lang/zh-cn/marketing.sign_list.json": () => import("./marketing.sign_list-2d527eb9.js"), "../app/lang/zh-cn/marketing.verifier.json": () => import("./marketing.verifier-fb68001b.js"), "../app/lang/zh-cn/marketing.verify.json": () => import("./marketing.verify-a01b4161.js"), "../app/lang/zh-cn/member.balance.json": () => import("./member.balance-7b831fb2.js"), "../app/lang/zh-cn/member.commission.json": () => import("./member.commission-6f09b642.js"), "../app/lang/zh-cn/member.growth.json": () => import("./member.growth-b8b132a4.js"), "../app/lang/zh-cn/member.label.edit.json": () => import("./member.label.edit-32f3c791.js"), "../app/lang/zh-cn/member.label.json": () => import("./member.label-d042fc75.js"), "../app/lang/zh-cn/member.level.json": () => import("./member.level-9883e926.js"), "../app/lang/zh-cn/member.level_edit.json": () => import("./member.level_edit-63ebdbf3.js"), "../app/lang/zh-cn/member.member.json": () => import("./member.member-2cc54a64.js"), "../app/lang/zh-cn/member.member_detail.json": () => import("./member.member_detail-49ebc798.js"), "../app/lang/zh-cn/member.point.json": () => import("./member.point-b9f9143f.js"), "../app/lang/zh-cn/poster.edit.json": () => import("./poster.edit-c0d45927.js"), "../app/lang/zh-cn/poster.list.json": () => import("./poster.list-6a917fd4.js"), "../app/lang/zh-cn/printer.edit.json": () => import("./printer.edit-03e2be08.js"), "../app/lang/zh-cn/printer.list.json": () => import("./printer.list-1cf7202e.js"), "../app/lang/zh-cn/printer.template_edit.json": () => import("./printer.template_edit-3092b283.js"), "../app/lang/zh-cn/printer.template_list.json": () => import("./printer.template_list-679ce0fb.js"), "../app/lang/zh-cn/setting.adminlogin.json": () => import("./setting.adminlogin-763acc1d.js"), "../app/lang/zh-cn/setting.agreement.json": () => import("./setting.agreement-ef53ab4e.js"), "../app/lang/zh-cn/setting.agreement_edit.json": () => import("./setting.agreement_edit-42ca6920.js"), "../app/lang/zh-cn/setting.cash_out.json": () => import("./setting.cash_out-b3a40561.js"), "../app/lang/zh-cn/setting.copyright.json": () => import("./setting.copyright-703776c8.js"), "../app/lang/zh-cn/setting.developer_token.json": () => import("./setting.developer_token-df8cac95.js"), "../app/lang/zh-cn/setting.export.json": () => import("./setting.export-6bcb66d7.js"), "../app/lang/zh-cn/setting.growth_rule.json": () => import("./setting.growth_rule-4682f358.js"), "../app/lang/zh-cn/setting.layout.json": () => import("./setting.layout-2d2ef354.js"), "../app/lang/zh-cn/setting.login.json": () => import("./setting.login-0e20a204.js"), "../app/lang/zh-cn/setting.map.json": () => import("./setting.map-a018c17d.js"), "../app/lang/zh-cn/setting.member.json": () => import("./setting.member-3c18afe5.js"), "../app/lang/zh-cn/setting.notice.json": () => import("./setting.notice-b12781da.js"), "../app/lang/zh-cn/setting.notice_records.json": () => import("./setting.notice_records-8b5d12a2.js"), "../app/lang/zh-cn/setting.oplatform.json": () => import("./setting.oplatform-ceddec97.js"), "../app/lang/zh-cn/setting.pay.json": () => import("./setting.pay-9d3502d5.js"), "../app/lang/zh-cn/setting.sms.json": () => import("./setting.sms-38c6ea20.js"), "../app/lang/zh-cn/setting.sms_records.json": () => import("./setting.sms_records-f32dcf96.js"), "../app/lang/zh-cn/setting.storage.json": () => import("./setting.storage-33557c9e.js"), "../app/lang/zh-cn/setting.system.json": () => import("./setting.system-533a107a.js"), "../app/lang/zh-cn/setting.transfer.json": () => import("./setting.transfer-dd7288e1.js"), "../app/lang/zh-cn/setting.transfer_scene.json": () => import("./setting.transfer_scene-a1236971.js"), "../app/lang/zh-cn/setting.weapp.json": () => import("./setting.weapp-38d65415.js"), "../app/lang/zh-cn/site.group.json": () => import("./site.group-79d11eb3.js"), "../app/lang/zh-cn/site.group_edit.json": () => import("./site.group_edit-ad4054d9.js"), "../app/lang/zh-cn/site.info.json": () => import("./site.info-3cdf0707.js"), "../app/lang/zh-cn/site.list.json": () => import("./site.list-f879a4a9.js"), "../app/lang/zh-cn/site.manage.json": () => import("./site.manage-d384cce7.js"), "../app/lang/zh-cn/site.user.json": () => import("./site.user-298548ec.js"), "../app/lang/zh-cn/site.user_info.json": () => import("./site.user_info-8949966a.js"), "../app/lang/zh-cn/tools.addon.edit.json": () => import("./tools.addon.edit-67fed17b.js"), "../app/lang/zh-cn/tools.addon.index.json": () => import("./tools.addon.index-64a332f0.js"), "../app/lang/zh-cn/tools.addon.list.json": () => import("./tools.addon.list-066ffe3b.js"), "../app/lang/zh-cn/tools.backup_records.json": () => import("./tools.backup_records-3ee06c5e.js"), "../app/lang/zh-cn/tools.code.edit.json": () => import("./tools.code.edit-ce482f8a.js"), "../app/lang/zh-cn/tools.code.index.json": () => import("./tools.code.index-2f01b5e9.js"), "../app/lang/zh-cn/tools.code.list.json": () => import("./tools.code.list-b3d1ec18.js"), "../app/lang/zh-cn/tools.detection.json": () => import("./tools.detection-2d1c5fc5.js"), "../app/lang/zh-cn/tools.schedule.json": () => import("./tools.schedule-3013f2ba.js"), "../app/lang/zh-cn/tools.schedule_log.json": () => import("./tools.schedule_log-c332642a.js"), "../app/lang/zh-cn/tools.updatecache.json": () => import("./tools.updatecache-c28011ba.js"), "../app/lang/zh-cn/tools.upgrade_records.json": () => import("./tools.upgrade_records-948f5c6a.js"), "../app/lang/zh-cn/user.center.json": () => import("./user.center-f848e53b.js"), "../app/lang/zh-cn/user.edit_center.json": () => import("./user.edit_center-86828913.js"), "../app/lang/zh-cn/wxoplatform.setting.json": () => import("./wxoplatform.setting-e351af9d.js"), "../app/lang/zh-cn/wxoplatform.weapp_version.json": () => import("./wxoplatform.weapp_version-cb21e15c.js") }), `../app/lang/${a}/${c}.json`)).default || {};
      let l = {};
      if (Object.keys(u).forEach((p) => {
        l[`${c}.${p}`] = u[p];
      }), s)
        try {
          let p = {};
          p = await loadAddonLang(s, a, "common"), Object.keys(p).forEach((d) => {
            l[d] = p[d];
          });
        } catch {
        }
      return this.i18n.global.mergeLocaleMessage(a, l), this.setI18nLanguage(a), nextTick();
    } catch {
      return this.setI18nLanguage(a), nextTick();
    }
  }
  /** 生产环境启动时预加载各插件全部语言包 */
  async preloadAddonLangs() {
    await preloadAllAddonLangs((s, i) => {
      this.i18n.global.mergeLocaleMessage(s, i);
    });
  }
}
const edit$1 = "编辑", info = "详情", createTime$1 = "创建时间", sort$1 = "排序", status$1 = "状态", operation$1 = "操作", more = "更多", statusNormal$1 = "正常", statusDeactivate$1 = "停用", startUsing = "启用", confirm$1 = "确认", save = "保存", back = "返回", cancel$1 = "取消", search = "搜索", reset = "重置", refresh = "刷新", refreshSuccess = "刷新成功", select = "选择", exportPlaceholder = "确定要导出数据吗？", exportTip = "批量导出数据", exportConfirm = "确定并导出", warning$1 = "提示", isShow$1 = "是否显示", show$1 = "显示", hidden$1 = "隐藏", icon$1 = "图标", userName = "用户名", headImg = "头像", accountNumber = "账号", accountSettings = "账号设置", realName = "名称", realNamePlaceholder = "请输入用户名称", password = "密码", confirmPassword = "确认密码", image = "图片", video = "视频", rename = "重命名", lookOver = "查看", selectAll = "全选", yes = "是", no = "否", copy = "复制", complete = "完成", copySuccess = "复制成功", notSupportCopy = "浏览器不支持一键复制，请手动进行复制", selectPlaceholder = "全部", provincePlaceholder = "请选择省", cityPlaceholder = "请选择市", districtPlaceholder = "请选择区/县", emptyData = "暂无数据", emptyQrCode = "暂无二维码", fileErr = "无法显示", upload = {
  root: "上传",
  selectimage: "选择图片",
  selectvideo: "选择视频",
  selecticon: "选择图标",
  selectnews: "选择图文",
  uploadimage: "上传图片",
  uploadvideo: "上传视频",
  addAttachmentCategory: "添加分组",
  attachmentCategoryPlaceholder: "请输入分组名称",
  attachmentEmpty: "暂无附件，请点击上传按钮上传",
  iconEmpty: "暂无图标",
  deleteCategoryTips: "确定要删除该分组吗？",
  deleteAttachmentTips: "确定要删除所选附件吗？如所选附件已被使用删除将会受到影响，请谨慎操作！",
  move: "移动",
  moveCategory: "移动分组",
  moveTo: "移动至",
  placeholderimageName: "请输入图片名称",
  placeholdervideoName: "请输入视频名称",
  placeholdericonName: "请输入图标名称",
  success: "上传成功",
  triggerUpperLimit: "可选数量已达上限",
  mediaEmpty: "暂无素材，请点击上传按钮上传"
}, tabs = {
  closeLeft: "关闭左侧",
  closeRight: "关闭右侧",
  closeOther: "关闭其他"
}, layout$1 = {
  layoutSetting: "主题设置",
  darkMode: "黑暗模式",
  sidebarMode: "主题风格",
  themeColor: "主题颜色",
  detectionLoginOperation: "确定",
  detectionLoginContent: "已检测到有其他账号登录，需要刷新后才能继续操作。",
  detectionLoginTip: "提示",
  layoutStyle: "布局风格",
  tab: "开启标签栏"
}, axios$1 = {
  400: "错误的请求",
  401: "请重新登录",
  403: "拒绝访问",
  404: "请求错误",
  405: "请求方法未允许",
  408: "请求超时",
  409: "请求跨域",
  500: "服务器内部错误",
  501: "网络未实现",
  502: "网络错误",
  503: "服务不可用",
  504: "网络超时",
  505: "http版本不支持该请求",
  unknownError: "未知错误",
  timeout: "网络请求超时！",
  requestError: "请求错误",
  errNetwork: "网络请求错误",
  baseUrlError: " 接口请求错误,请检查VITE_APP_BASE_URL参数配置或者伪静态配置, <a style='text-decoration: underline;' href='https://www.kancloud.cn/niucloud/niucloud-admin-develop/3213750' target='blank'>点击查看相关手册</a>"
}, linkPlaceholder = "请选择跳转链接", selectLinkTips = "链接选择", diyLinkName = "链接名称", diyLinkNamePlaceholder = "请输入链接名称", diyLinkNameNotEmpty = "链接名称不能为空", diyLinkUrl = "跳转路径", diyLinkUrlPlaceholder = "请输入跳转路径", diyLinkUrlNotEmpty = "跳转路径不能为空", diyAppletId = "小程序AppID", diyAppletIdPlaceholder = "请输入要打开的小程序的appid", diyAppletIdNotEmpty = "小程序AppID不能为空", diyAppletPage = "小程序路径", diyAppletPagePlaceholder = "请输入要打开的小程序路径", diyAppletPageNotEmpty = "小程序路径不能为空", diyMakePhone = "电话号码", diyMakePhonePlaceholder = "请输入电话号码", diyMakePhoneNotEmpty = "电话号码不能为空", returnToPreviousPage = "返回", preview = "预览", emptyApp = "暂未安装任何应用", newInfo = "最新消息", visitWap = "访问店铺", mapSetting = "地图设置", mapKey = "腾讯地图KEY", indexTemplate = "首页模版", indexSwitch = "切换首页", indexWarning = "你确定要切换首页吗？", originalPassword = "原始密码", newPassword = "新密码", passwordCopy = "确认密码", passwordTip = "修改密码时必填.不修改密码时留空", originalPasswordPlaceholder = "请输入原始密码", passwordPlaceholder = "请输入新密码", originalPasswordHint = "原始密码不能为空", newPasswordHint = "请输入确认密码", doubleCipherHint = "两次新密码不同", confirmPasswordError = "两次新密码不同", upgrade = {
  upgradeButton: "立即升级",
  title: "升级",
  upgradingTips: "有正在执行的升级任务，",
  clickView: "点击查看",
  dirPermission: "目录读写权限",
  path: "路径",
  demand: "要求",
  readable: "可读",
  write: "可写",
  upgradeSuccess: "升级成功",
  localBuild: "本地编译",
  cloudBuild: "重试",
  rollback: "回滚",
  showDialogCloseTips: "升级任务尚未完成，关闭将取消升级，是否要继续关闭？",
  upgradeCompleteTips: "升级完成后还必须要重新编译admin wap web端，以免影响到程序正常运行。",
  upgradeTips: "应用和插件升级时，系统会自动备份当前程序及数据库。升级功能不会造成您当前程序的损坏或者数据的丢失，请放心使用，但是升级过程可能会因为兼容性等各种原因出现意外的升级错误，当出现错误时，系统将会自动回退上一版本！若回退失败，请参考链接<a href='https://www.kancloud.cn/niushop/niushop_v6/3228611' target='_blank' class='text-primary'> https://www.kancloud.cn/niushop/niushop_v6/3228611 </a>手动回退上一版本!",
  knownToKnow: "我已知晓，不需要再次提示",
  cloudBuildErrorTips: "一键云编译队列任务过多，请等待几分钟后重试！",
  isNeedBackup: "是否需要备份",
  isNeedBackupTips: "检测到已存在备份，此次升级是否需要备份，不需要备份在升级出现异常时将会恢复最近的一次备份。",
  isNeedBackupBtn: "查看备份记录",
  option: "选项",
  isNeedCloudbuild: "是否需要云编译",
  cloudbuildTips: "此次升级的同时是否需要进行云编译"
}, cloudbuild = {
  title: "云编译",
  executingTips: "有正在执行的编译任务，",
  clickView: "点击查看",
  dirPermission: "目录读写权限",
  path: "路径",
  demand: "要求",
  readable: "可读",
  write: "可写",
  cloudbuildSuccess: "编译完成",
  showDialogCloseTips: "编译任务尚未完成，关闭将取消编译，是否要继续关闭？"
}, formSelectContentTitle = "表单名称", formSelectContentTitlePlaceholder = "请输入表单名称", formSelectContentTypeName = "表单类型", formSelectContentTypeNamePlaceholder = "请选择表单类型", formSelectContentTypeAll = "全部", formSelectContentTips = "请选择表单", appName = "应用名/版本信息", appIdentification = "应用标识", introduction = "简介", type = "类型", localAppText = "插件管理", upgrade2 = "升级", installLabel = "已安装", uninstalledLabel = "未安装", buyLabel = "已购买", cloudBuild$1 = "云编译", newVersion = "最新版本", tipText = "标识指开发应用或插件的文件夹名称", gxx = "更新信息", nextStep = "下一步", prev = "上一步", viewUpgradeContent = "查看升级内容", testDirectoryPermissions = "检测目录权限", backupFiles = "备份文件", startUpgrade = "开始升级", upgradeEnd = "升级完成", cloudBuildTips = "是否要进行云编译该操作可能会影响到正在访问的客户是否要继续操作？", promoteUrl = "推广链接", downLoadQRCode = "下载二维码", configureFailed = "配置失败", lefttitle = "左侧标题", righttitle = "右侧标题", leftDesc = "左侧简介", rightDesc = "右侧简介", descPlaceholder = "请输入简介内容", zhCn = {
  edit: edit$1,
  delete: "删除",
  info,
  createTime: createTime$1,
  sort: sort$1,
  status: status$1,
  operation: operation$1,
  more,
  statusNormal: statusNormal$1,
  statusDeactivate: statusDeactivate$1,
  startUsing,
  confirm: confirm$1,
  save,
  back,
  cancel: cancel$1,
  search,
  reset,
  refresh,
  refreshSuccess,
  select,
  export: "导出列表",
  exportPlaceholder,
  exportTip,
  exportConfirm,
  warning: warning$1,
  isShow: isShow$1,
  show: show$1,
  hidden: hidden$1,
  icon: icon$1,
  userName,
  headImg,
  accountNumber,
  accountSettings,
  realName,
  realNamePlaceholder,
  password,
  confirmPassword,
  image,
  video,
  rename,
  lookOver,
  selectAll,
  yes,
  no,
  copy,
  complete,
  copySuccess,
  notSupportCopy,
  selectPlaceholder,
  provincePlaceholder,
  cityPlaceholder,
  districtPlaceholder,
  emptyData,
  emptyQrCode,
  fileErr,
  upload,
  tabs,
  layout: layout$1,
  axios: axios$1,
  linkPlaceholder,
  selectLinkTips,
  diyLinkName,
  diyLinkNamePlaceholder,
  diyLinkNameNotEmpty,
  diyLinkUrl,
  diyLinkUrlPlaceholder,
  diyLinkUrlNotEmpty,
  diyAppletId,
  diyAppletIdPlaceholder,
  diyAppletIdNotEmpty,
  diyAppletPage,
  diyAppletPagePlaceholder,
  diyAppletPageNotEmpty,
  diyMakePhone,
  diyMakePhonePlaceholder,
  diyMakePhoneNotEmpty,
  returnToPreviousPage,
  preview,
  emptyApp,
  newInfo,
  visitWap,
  mapSetting,
  mapKey,
  indexTemplate,
  indexSwitch,
  indexWarning,
  originalPassword,
  newPassword,
  passwordCopy,
  passwordTip,
  originalPasswordPlaceholder,
  passwordPlaceholder,
  originalPasswordHint,
  newPasswordHint,
  doubleCipherHint,
  confirmPasswordError,
  upgrade,
  cloudbuild,
  formSelectContentTitle,
  formSelectContentTitlePlaceholder,
  formSelectContentTypeName,
  formSelectContentTypeNamePlaceholder,
  formSelectContentTypeAll,
  formSelectContentTips,
  appName,
  appIdentification,
  introduction,
  type,
  localAppText,
  upgrade2,
  installLabel,
  uninstalledLabel,
  buyLabel,
  cloudBuild: cloudBuild$1,
  newVersion,
  tipText,
  gxx,
  return: "返回",
  nextStep,
  prev,
  viewUpgradeContent,
  testDirectoryPermissions,
  backupFiles,
  startUpgrade,
  upgradeEnd,
  cloudBuildTips,
  promoteUrl,
  downLoadQRCode,
  configureFailed,
  lefttitle,
  righttitle,
  leftDesc,
  rightDesc,
  descPlaceholder
}, edit = "Edit", createTime = "Create Time", sort = "Sort", status = "Status", operation = "Operation", statusNormal = "Normal", statusDeactivate = "Deactivate", confirm = "Confirm", cancel = "Cancel", warning = "Warning", isShow = "Show or not", show = "show", hidden = "hidden", icon = "Icon", layout = {
  layoutSetting: "Layout configuration",
  darkMode: "Dark mode",
  themeColor: "Theme color"
}, axios = {
  400: "Wrong request            ",
  401: "Please login again",
  403: "Access denied",
  404: "Request error, the resource was not found",
  405: "Request method not allowed",
  408: "Request timeout",
  500: "Server side error",
  501: "Network not implemented",
  502: "Network error",
  503: "Service unavailable",
  504: "Network Timeout",
  505: "The http version does not support the request",
  unknownError: "Unknown Error",
  timeout: "Network request timeout!"
}, en = {
  edit,
  delete: "Delete",
  createTime,
  sort,
  status,
  operation,
  statusNormal,
  statusDeactivate,
  confirm,
  cancel,
  warning,
  isShow,
  show,
  hidden,
  icon,
  layout,
  axios
};
let i18n = createI18n({
  locale: "zh-cn",
  fallbackLocale: "zh-cn",
  datetimeFormats: {},
  numberFormats: {},
  globalInjection: !0,
  //是否全局注入
  silentTranslationWarn: !0,
  messages: {
    "zh-cn": zhCn,
    en
  },
  silentFallbackWarn: !0
});
const language = new Language(i18n);
var nprogressExports = {}, nprogress = {
  get exports() {
    return nprogressExports;
  },
  set exports(r) {
    nprogressExports = r;
  }
};
/* NProgress, (c) 2013, 2014 Rico Sta. Cruz - http://ricostacruz.com/nprogress
 * @license MIT */
(function(r, s) {
  (function(i, a) {
    r.exports = a();
  })(commonjsGlobal, function() {
    var i = {};
    i.version = "0.2.0";
    var a = i.settings = {
      minimum: 0.08,
      easing: "ease",
      positionUsing: "",
      speed: 200,
      trickle: !0,
      trickleRate: 0.02,
      trickleSpeed: 800,
      showSpinner: !0,
      barSelector: '[role="bar"]',
      spinnerSelector: '[role="spinner"]',
      parent: "body",
      template: '<div class="bar" role="bar"><div class="peg"></div></div><div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'
    };
    i.configure = function(g) {
      var _, y;
      for (_ in g)
        y = g[_], y !== void 0 && g.hasOwnProperty(_) && (a[_] = y);
      return this;
    }, i.status = null, i.set = function(g) {
      var _ = i.isStarted();
      g = c(g, a.minimum, 1), i.status = g === 1 ? null : g;
      var y = i.render(!_), b = y.querySelector(a.barSelector), S = a.speed, P = a.easing;
      return y.offsetWidth, p(function(E) {
        a.positionUsing === "" && (a.positionUsing = i.getPositioningCSS()), d(b, l(g, S, P)), g === 1 ? (d(y, {
          transition: "none",
          opacity: 1
        }), y.offsetWidth, setTimeout(function() {
          d(y, {
            transition: "all " + S + "ms linear",
            opacity: 0
          }), setTimeout(function() {
            i.remove(), E();
          }, S);
        }, S)) : setTimeout(E, S);
      }), this;
    }, i.isStarted = function() {
      return typeof i.status == "number";
    }, i.start = function() {
      i.status || i.set(0);
      var g = function() {
        setTimeout(function() {
          i.status && (i.trickle(), g());
        }, a.trickleSpeed);
      };
      return a.trickle && g(), this;
    }, i.done = function(g) {
      return !g && !i.status ? this : i.inc(0.3 + 0.5 * Math.random()).set(1);
    }, i.inc = function(g) {
      var _ = i.status;
      return _ ? (typeof g != "number" && (g = (1 - _) * c(Math.random() * _, 0.1, 0.95)), _ = c(_ + g, 0, 0.994), i.set(_)) : i.start();
    }, i.trickle = function() {
      return i.inc(Math.random() * a.trickleRate);
    }, function() {
      var g = 0, _ = 0;
      i.promise = function(y) {
        return !y || y.state() === "resolved" ? this : (_ === 0 && i.start(), g++, _++, y.always(function() {
          _--, _ === 0 ? (g = 0, i.done()) : i.set((g - _) / g);
        }), this);
      };
    }(), i.render = function(g) {
      if (i.isRendered())
        return document.getElementById("nprogress");
      v(document.documentElement, "nprogress-busy");
      var _ = document.createElement("div");
      _.id = "nprogress", _.innerHTML = a.template;
      var y = _.querySelector(a.barSelector), b = g ? "-100" : u(i.status || 0), S = document.querySelector(a.parent), P;
      return d(y, {
        transition: "all 0 linear",
        transform: "translate3d(" + b + "%,0,0)"
      }), a.showSpinner || (P = _.querySelector(a.spinnerSelector), P && w(P)), S != document.body && v(S, "nprogress-custom-parent"), S.appendChild(_), _;
    }, i.remove = function() {
      f(document.documentElement, "nprogress-busy"), f(document.querySelector(a.parent), "nprogress-custom-parent");
      var g = document.getElementById("nprogress");
      g && w(g);
    }, i.isRendered = function() {
      return !!document.getElementById("nprogress");
    }, i.getPositioningCSS = function() {
      var g = document.body.style, _ = "WebkitTransform" in g ? "Webkit" : "MozTransform" in g ? "Moz" : "msTransform" in g ? "ms" : "OTransform" in g ? "O" : "";
      return _ + "Perspective" in g ? "translate3d" : _ + "Transform" in g ? "translate" : "margin";
    };
    function c(g, _, y) {
      return g < _ ? _ : g > y ? y : g;
    }
    function u(g) {
      return (-1 + g) * 100;
    }
    function l(g, _, y) {
      var b;
      return a.positionUsing === "translate3d" ? b = { transform: "translate3d(" + u(g) + "%,0,0)" } : a.positionUsing === "translate" ? b = { transform: "translate(" + u(g) + "%,0)" } : b = { "margin-left": u(g) + "%" }, b.transition = "all " + _ + "ms " + y, b;
    }
    var p = function() {
      var g = [];
      function _() {
        var y = g.shift();
        y && y(_);
      }
      return function(y) {
        g.push(y), g.length == 1 && _();
      };
    }(), d = function() {
      var g = ["Webkit", "O", "Moz", "ms"], _ = {};
      function y(E) {
        return E.replace(/^-ms-/, "ms-").replace(/-([\da-z])/gi, function(C, k) {
          return k.toUpperCase();
        });
      }
      function b(E) {
        var C = document.body.style;
        if (E in C)
          return E;
        for (var k = g.length, $ = E.charAt(0).toUpperCase() + E.slice(1), x; k--; )
          if (x = g[k] + $, x in C)
            return x;
        return E;
      }
      function S(E) {
        return E = y(E), _[E] || (_[E] = b(E));
      }
      function P(E, C, k) {
        C = S(C), E.style[C] = k;
      }
      return function(E, C) {
        var k = arguments, $, x;
        if (k.length == 2)
          for ($ in C)
            x = C[$], x !== void 0 && C.hasOwnProperty($) && P(E, $, x);
        else
          P(E, k[1], k[2]);
      };
    }();
    function m(g, _) {
      var y = typeof g == "string" ? g : h(g);
      return y.indexOf(" " + _ + " ") >= 0;
    }
    function v(g, _) {
      var y = h(g), b = y + _;
      m(y, _) || (g.className = b.substring(1));
    }
    function f(g, _) {
      var y = h(g), b;
      m(g, _) && (b = y.replace(" " + _ + " ", " "), g.className = b.substring(1, b.length - 1));
    }
    function h(g) {
      return (" " + (g.className || "") + " ").replace(/\s+/gi, " ");
    }
    function w(g) {
      g && g.parentNode && g.parentNode.removeChild(g);
    }
    return i;
  });
})(nprogress, nprogressExports);
const NProgress = nprogressExports, useAppStore = defineStore("app", {
  state: () => ({
    route: {},
    routeRefreshTag: !0,
    pageReturn: !1
  }),
  actions: {
    refreshRouterView() {
      this.routeRefreshTag = !1, NProgress.start(), nextTick(() => {
        this.routeRefreshTag = !0, NProgress.done();
      });
    }
  }
});
function currentRoute() {
  return getCurrentInstance() ? useRoute() : useAppStore().route;
}
const t$1 = (r) => {
  const s = currentRoute();
  let i = resolveRouteAddon(s);
  const a = resolveRouteView(s);
  i || (i = inferAddonFromPath(a));
  const u = `${resolveLangFile(i, a)}.${r}`;
  return i18n.global.t(u) != u ? i18n.global.t(u) : i18n.global.t(r);
}, index$a = {
  install(r) {
    r.use(i18n);
  }
};
function login(r, s) {
  return request.get(`login/${s}`, { params: r });
}
function logout() {
  return request.put("auth/logout", {}, { showErrorMessage: !1 });
}
function getAuthMenus(r) {
  return request.get("auth/authmenu", { params: r });
}
function getSiteInfo$1() {
  return request.get("auth/site");
}
function getLoginConfig$1() {
  return request.get("login/config");
}
function getVersions() {
  return request.get("sys/info");
}
function getInfo() {
  return request.get("sys/role");
}
function getUrl() {
  return request.get("sys/url");
}
function getRoleList(r) {
  return request.get("sys/role", { params: r });
}
function getRoleInfo(r) {
  return request.get(`sys/role/${r}`);
}
function addRole(r) {
  return request.post("sys/role", r, { showSuccessMessage: !0 });
}
function editRole(r) {
  return request.put(`sys/role/${r.role_id}`, r, { showSuccessMessage: !0 });
}
function deleteRole(r) {
  return request.delete(`sys/role/${r}`, { showSuccessMessage: !0 });
}
function modifyRoleStatus(r) {
  return request.put("sys/role/status", r, { showSuccessMessage: !0 });
}
function allRole() {
  return request.get("sys/role/all");
}
function getMenus(r) {
  return request.get(`sys/menu/${r}`);
}
function getMenuInfo(r, s) {
  return request.get(`sys/menu/${r}/info/${s}`);
}
function addMenu(r) {
  return request.post("sys/menu", r, { showSuccessMessage: !0 });
}
function editMenu(r) {
  return request.put(`sys/menu/${r.app_type}/${r.menu_key}`, r, { showSuccessMessage: !0 });
}
function deleteMenu(r, s) {
  return request.delete(`sys/menu/${r}/${s}`, { showSuccessMessage: !0 });
}
function getSystemMenu() {
  return request.get("sys/menu/system_menu");
}
function getAddonMenu(r) {
  return request.get(`sys/menu/addon_menu/${r}`);
}
function getMenuByTypeDir(r = "system") {
  return request.get(`sys/menu/dir/${r}`);
}
function getSiteMenus() {
  return request.get("site/site/menu");
}
function getWebsite() {
  return request.get("sys/config/website");
}
function getWebConfig() {
  return request.get("sys/web/website");
}
function getWebCopyright() {
  return request.get("sys/web/copyright");
}
function setWebsite(r) {
  return request.put("sys/config/website", r, { showSuccessMessage: !0 });
}
function getCopyright() {
  return request.get("sys/config/copyright");
}
function getService() {
  return request.get("sys/config/service");
}
function setCopyright(r) {
  return request.put("sys/config/copyright", r, { showSuccessMessage: !0 });
}
function getAttachmentCategoryList(r) {
  return request.get("sys/attachment/category", { params: r });
}
function addAttachmentCategory(r) {
  return request.post("sys/attachment/category", r, { showSuccessMessage: !0 });
}
function editAttachmentCategory(r) {
  return request.put(`sys/attachment/category/${r.id}`, r, { showSuccessMessage: !0 });
}
function deleteAttachmentCategory(r) {
  return request.delete(`sys/attachment/category/${r}`, { showSuccessMessage: !0 });
}
function getAttachmentList(r) {
  return request.get("sys/attachment", { params: r });
}
function deleteAttachment(r) {
  return request.delete("sys/attachment/del", { data: r, showSuccessMessage: !0 });
}
function moveAttachment(r) {
  return request.put("sys/attachment/batchmove", r);
}
function getAuthMenu() {
  return request.get("auth/site/showmenu");
}
function getEnv() {
  return request.get("sys/env");
}
function getAreaListByPid(r = 0) {
  return request.get(`sys/area/list_by_pid/${r}`);
}
function getAreatree(r = 1) {
  return request.get(`sys/area/tree/${r}`);
}
function getAddressInfo(r) {
  return request.get("sys/area/get_info", { params: r });
}
function getContraryAddress(r) {
  return request.get("sys/area/contrary", { params: r });
}
function getAreaByCode(r) {
  return request.get(`sys/area/code/${r}`);
}
function getStorageList() {
  return request.get("sys/storage");
}
function getStorageInfo(r) {
  return request.get(`sys/storage/${r}`);
}
function editStorage(r) {
  return request.put(`sys/storage/${r.storage_type}`, r, { showSuccessMessage: !0 });
}
function getPayConfig(r) {
  return request.get(`pay/config/${r}`);
}
function setPayConfig(r) {
  return request.put(`pay/config/${r.type}`, r, { showSuccessMessage: !0 });
}
function getTransferInfo(r) {
  return request.get(`pay/channel/lists/${r}`);
}
function setTransferInfo(r) {
  return request.post("pay/channel/set/transfer", r, { showSuccessMessage: !0 });
}
function getCronList(r) {
  return request.get("sys/schedule/list", { params: r });
}
function getCronInfo(r) {
  return request.get(`sys/cron/${r}`);
}
function getCronTemplate() {
  return request.get("sys/schedule/template");
}
function getCronDateType() {
  return request.get("sys/schedule/datetype");
}
function getWeek() {
  return request.get("sys/date/week");
}
function addCron(r) {
  return request.post("sys/schedule", r, { showSuccessMessage: !0 });
}
function editCron(r) {
  return request.put(`sys/schedule/${r.id}`, r, { showSuccessMessage: !0 });
}
function deleteCron(r) {
  return request.delete(`sys/schedule/${r}`, { showSuccessMessage: !0 });
}
function doCron(r) {
  return request.put(`sys/schedule/do/${r.id}`, r, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function getCronLogList(r) {
  return request.get("sys/schedule/log/list", { params: r });
}
function deleteCronLog(r) {
  return request.put("sys/schedule/log/delete", r, { showSuccessMessage: !0 });
}
function clearCronLog(r) {
  return request.put("sys/schedule/log/clear", r, { showSuccessMessage: !0 });
}
function resetCron() {
  return request.post("sys/schedule/reset", { showSuccessMessage: !0 });
}
function getAgreementList() {
  return request.get("sys/agreement");
}
function getAgreementInfo(r) {
  return request.get(`sys/agreement/${r}`);
}
function editAgreement(r) {
  return request.put(`sys/agreement/${r.key}`, r, { showSuccessMessage: !0 });
}
function getChannelType() {
  return request.get("sys/channel");
}
function getSceneDomain() {
  return request.get("sys/scene_domain");
}
function getConfigLogin() {
  return request.get("sys/config/login");
}
function setConfigLogin(r) {
  return request.put("sys/config/login", r, { showSuccessMessage: !0 });
}
function getPayConfigList() {
  return request.get("pay/channel/lists");
}
function setPatConfig(r) {
  return request.post("pay/channel/set/all", r, { showSuccessMessage: !0 });
}
function menuRefresh() {
  return request.post("sys/menu/refresh", {});
}
function clearSchemaCache() {
  return request.post("sys/schema/clear", {}, { showSuccessMessage: !0 });
}
function clearCache() {
  return request.post("sys/cache/clear", {}, { showSuccessMessage: !0 });
}
function getAppMange() {
  return request.get("sys/applist");
}
function setMap(r) {
  return request.put("sys/config/map", r, { showSuccessMessage: !0 });
}
function getMap(r) {
  return request.get("sys/config/map", { params: r });
}
function getPayAuditList(r) {
  return request.get("pay/audit", { params: r });
}
function payAuditPass(r) {
  return request.put(`pay/pass/${r}`, {}, { showSuccessMessage: !0 });
}
function payAuditRefuse(r) {
  return request.put(`pay/refuse/${r.out_trade_no}`, r, { showSuccessMessage: !0 });
}
function getPayDetail(r) {
  return request.get(`pay/detail/${r}`);
}
function getAddonList() {
  return request.get("app/getAddonList");
}
function getDeveloperToken() {
  return request.get("sys/config/developer_token");
}
function setDeveloperToken(r) {
  return request.put("sys/config/developer_token", r, { showSuccessMessage: !0 });
}
function getWebsiteLayout() {
  return request.get("sys/web/layout");
}
function getLayout() {
  return request.get("sys/config/layout");
}
function setLayout(r) {
  return request.put("sys/config/layout", r, { showSuccessMessage: !0 });
}
function getThemecolor() {
  return request.get("sys/config/themecolor");
}
function setThemecolor(r) {
  return request.put("sys/config/themecolor", r);
}
function getExportList(r) {
  return request.get("sys/export", { params: r });
}
function getExportStatusList() {
  return request.get("sys/export/status");
}
function getExportKeyList() {
  return request.get("sys/export/type");
}
function exportData(r, s) {
  return request.get(`sys/export/${r}`, { params: s });
}
function exportDataCheck(r, s) {
  return request.get(`sys/export/check/${r}`, { params: s });
}
function deleteExport(r) {
  return request.delete(`sys/export/${r}`, { showSuccessMessage: !0 });
}
function getWxoplatform() {
  return request.get("sys/wxoplatform/config");
}
function getQrcode(r) {
  return request.get("sys/qrcode", { params: r, showErrorMessage: !1 });
}
function checkJobStatus() {
  return request.get("sys/job");
}
const theme = storage.get("theme") ?? {}, useSystemStore = defineStore("system", {
  state: () => ({
    menuIsCollapse: !1,
    menuDrawer: !1,
    dark: theme.dark ?? !1,
    theme: theme.theme ?? "#273de3",
    sidebar: theme.sidebar ?? "oneType",
    lang: storage.get("lang") ?? "zh-cn",
    sidebarStyle: theme.sidebarStyle ?? "threeType",
    currHeadMenuName: "",
    website: {},
    layoutConfig: {},
    tab: storage.get("tab") ?? !1
  }),
  actions: {
    setHeadMenu(r) {
      this.currHeadMenuName = r;
    },
    setTheme(r, s) {
      this[r] = s, theme[r] = s, storage.set({ key: "theme", data: theme });
    },
    toggleMenuCollapse(r) {
      this.menuIsCollapse = r, storage.set({ key: "menuiscollapse", data: r }), useCssVar("--aside-width").value = r ? "calc(var(--el-menu-icon-width) + var(--el-menu-base-level-padding) * 2)" : "210px";
    },
    async getWebsiteInfo() {
      await getWebConfig().then(({ data: r }) => {
        this.website = r;
      }).catch(() => {
      });
    },
    async getWebsiteLayout() {
      await getWebsiteLayout().then(({ data: r }) => {
        this.layoutConfig = r;
      }).catch(() => {
      });
    }
  }
}), _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(r) {
    const a = Object.assign(/* @__PURE__ */ Object.assign({ "./admin/index.vue": () => import("./index-e30fcaa2.js"), "./admin_simplicity/index.vue": () => import("./index-bc4bd733.js"), "./bussiness/index.vue": () => import("./index-327f00d0.js"), "./darkside/index.vue": () => import("./index-e45e22bf.js"), "./decorate/index.vue": () => Promise.resolve().then(() => index$8), "./default/index.vue": () => import("./index-06e3cec2.js"), "./lightside/index.vue": () => import("./index-9f5b86a7.js"), "./profession/index.vue": () => import("./index-0686132c.js"), "./routine/index.vue": () => import("./index-c4221658.js") }), /* @__PURE__ */ Object.assign({ "/src/addon/home_service/layout/index.vue": () => import("./index-7ac972e3.js"), "/src/addon/o2o/layout/index.vue": () => import("./index-6a0ca7ec.js") }));
    let c = "default";
    switch (getAppType()) {
      case "admin":
        c = storage.get("admin_layout") || "admin";
        break;
      default:
        const l = useUserStore().siteInfo;
        if (l && l.apps) {
          const p = useSystemStore().layoutConfig;
          l.apps.length == 1 ? p[l.apps[0].key] != null && (c = p[l.apps[0].key]) : p.system != null && (c = p.system);
        }
    }
    const u = ref(null);
    return Object.keys(a).forEach((l) => {
      l.indexOf(`/${c}/`) !== -1 && (u.value = markRaw(defineAsyncComponent(a[l])));
    }), !u.value && (u.value = markRaw(defineAsyncComponent(a["./default/index.vue"]))), provide("setLayout", (l) => {
      c != l && (c = l, Object.keys(a).forEach((p) => {
        p.indexOf(`/${l}/`) !== -1 && (u.value = markRaw(defineAsyncComponent(a[p])));
      }));
    }), (l, p) => (openBlock(), createBlock(resolveDynamicComponent(u.value)));
  }
}), index$9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$5
}, Symbol.toStringTag, { value: "Module" })), _export_sfc = (r, s) => {
  const i = r.__vccOpts || r;
  for (const [a, c] of s)
    i[a] = c;
  return i;
}, _sfc_main$4 = {};
function _sfc_render(r, s) {
  const i = resolveComponent("router-view"), a = resolveComponent("el-container");
  return openBlock(), createBlock(a, { class: "w-screen h-screen min-w-[1200px]" }, {
    default: withCtx(() => [
      createVNode(i)
    ]),
    _: 1
  });
}
const Decorate = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render]]), index$8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Decorate
}, Symbol.toStringTag, { value: "Module" }));
function clearAddonStyleCache() {
  document.querySelectorAll("style[data-addon-style]").forEach((r) => r.remove()), clearAddonModuleCache();
}
const load404 = () => import("./404-4e4ba735.js"), allAddonVueModules$1 = /* @__PURE__ */ Object.assign({ "../addon/home_service/views/card/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-7ac972e3.js"), "../addon/home_service/views/card/components/goods-select-popup.vue": () => import("./goods-select-popup-1bbd42df.js"), "../addon/home_service/views/card/edit.vue": () => import("./edit-fcc89834.js"), "../addon/home_service/views/card/list.vue": () => import("./list-788e9d8a.js"), "../addon/home_service/views/diy/components/edit-homeService-badge-nav.vue": () => import("./edit-homeService-badge-nav-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-carousel-search.vue": () => import("./edit-homeService-carousel-search-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-many-goods-list.vue": () => import("./edit-homeService-many-goods-list-89d17ae1.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-member-panel.vue": () => import("./edit-homeService-member-panel-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-order-info.vue": () => import("./edit-homeService-order-info-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-pintuan.vue": () => import("./edit-homeService-pintuan-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-promo-banner.vue": () => import("./edit-homeService-promo-banner-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-rubik-cube.vue": () => import("./edit-homeService-rubik-cube-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-seckill.vue": () => import("./edit-homeService-seckill-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-banner.vue": () => import("./edit-homeServicemember-banner-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-card.vue": () => import("./edit-homeServicemember-card-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-cardList.vue": () => import("./edit-homeServicemember-cardList-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-guarantee.vue": () => import("./edit-homeServicemember-guarantee-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-info.vue": () => import("./edit-homeServicemember-info-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-lowCost.vue": () => import("./edit-homeServicemember-lowCost-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-panicBuying.vue": () => import("./edit-homeServicemember-panicBuying-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-settle.vue": () => import("./edit-homeServicemember-settle-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-subguarantee.vue": () => import("./edit-homeServicemember-subguarantee-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-technician-list-recommed.vue": () => import("./edit-homeServicemember-technician-list-recommed-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-technician-list.vue": () => import("./edit-homeServicemember-technician-list-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/link-select-card.vue": () => import("./link-select-card-44d3e532.js").then((r) => r._), "../addon/home_service/views/diy/components/link-select-category.vue": () => import("./link-select-category-f868d043.js").then((r) => r._), "../addon/home_service/views/diy/components/link-select-goods.vue": () => import("./link-select-goods-a56ef886.js").then((r) => r._), "../addon/home_service/views/feedback/list.vue": () => import("./list-2c2b8751.js"), "../addon/home_service/views/finance/components/BankTransferDialog.vue": () => import("./BankTransferDialog-51ef43c6.js"), "../addon/home_service/views/finance/invoice.vue": () => import("./invoice-655f2c08.js"), "../addon/home_service/views/finance/store_detail.vue": () => import("./store_detail-655f2c08.js"), "../addon/home_service/views/finance/store_finance.vue": () => import("./store_finance-655f2c08.js"), "../addon/home_service/views/finance/technician_detail.vue": () => import("./technician_detail-655f2c08.js"), "../addon/home_service/views/finance/technician_finance.vue": () => import("./technician_finance-655f2c08.js"), "../addon/home_service/views/finance/withdrawal_review.vue": () => import("./withdrawal_review-655f2c08.js"), "../addon/home_service/views/goods/category.vue": () => import("./category-655f2c08.js"), "../addon/home_service/views/goods/category_config.vue": () => import("./category_config-4ceed3eb.js"), "../addon/home_service/views/goods/city.vue": () => import("./city-655f2c08.js"), "../addon/home_service/views/goods/components/card-select-popup.vue": () => import("./card-select-popup-c65cbf4a.js"), "../addon/home_service/views/goods/components/category-edit.vue": () => import("./category-edit-655f2c08.js"), "../addon/home_service/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-6a0ca7ec.js"), "../addon/home_service/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-3e1fd6d1.js"), "../addon/home_service/views/goods/components/guarantee-edit.vue": () => import("./guarantee-edit-655f2c08.js"), "../addon/home_service/views/goods/components/special-edit.vue": () => import("./special-edit-655f2c08.js"), "../addon/home_service/views/goods/edit.vue": () => import("./edit-9206e2a3.js"), "../addon/home_service/views/goods/guarantee.vue": () => import("./guarantee-655f2c08.js"), "../addon/home_service/views/goods/list.vue": () => import("./list-9439af69.js"), "../addon/home_service/views/goods/special.vue": () => import("./special-655f2c08.js"), "../addon/home_service/views/help/category.vue": () => import("./category-7ac972e3.js"), "../addon/home_service/views/help/components/edit-category.vue": () => import("./edit-category-655f2c08.js"), "../addon/home_service/views/help/edit.vue": () => import("./edit-688c98a8.js"), "../addon/home_service/views/help/list.vue": () => import("./list-1ad78c96.js"), "../addon/home_service/views/index.vue": () => import("./index-fad42df8.js"), "../addon/home_service/views/marketing/coupon/add.vue": () => import("./add-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/coupon-collection.vue": () => import("./coupon-collection-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/coupon-select-content.vue": () => import("./coupon-select-content-5f26f851.js"), "../addon/home_service/views/marketing/coupon/components/coupon-send-popop.vue": () => import("./coupon-send-popop-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/coupon-send-records.vue": () => import("./coupon-send-records-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/select-member.vue": () => import("./select-member-d4d11c63.js"), "../addon/home_service/views/marketing/coupon/edit.vue": () => import("./edit-655f2c08.js"), "../addon/home_service/views/marketing/coupon/list.vue": () => import("./list-6a0ca7ec.js"), "../addon/home_service/views/marketing/giftcard/list.vue": () => import("./list-655f2c08.js"), "../addon/home_service/views/marketing/insurance/config.vue": () => import("./config-655f2c08.js"), "../addon/home_service/views/marketing/lottery/list.vue": () => import("./list-8c10629e.js"), "../addon/home_service/views/marketing/pintuan/list.vue": () => import("./list-24ca72c5.js"), "../addon/home_service/views/marketing/seckill/list.vue": () => import("./list-7ac972e3.js"), "../addon/home_service/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-655f2c08.js"), "../addon/home_service/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-655f2c08.js"), "../addon/home_service/views/order/components/add-address.vue": () => import("./add-address-75f8826a.js"), "../addon/home_service/views/order/components/address-list.vue": () => import("./address-list-655f2c08.js"), "../addon/home_service/views/order/components/coupon-list.vue": () => import("./coupon-list-655f2c08.js"), "../addon/home_service/views/order/components/friend-pay.vue": () => import("./friend-pay-655f2c08.js"), "../addon/home_service/views/order/components/goods-limit.vue": () => import("./goods-limit-655f2c08.js"), "../addon/home_service/views/order/components/manjian-info.vue": () => import("./manjian-info-655f2c08.js"), "../addon/home_service/views/order/components/order-export-select.vue": () => import("./order-export-select-6a0ca7ec.js"), "../addon/home_service/views/order/components/pay.vue": () => import("./pay-72511c27.js"), "../addon/home_service/views/order/components/returnvisit.vue": () => import("./returnvisit-3c6c364f.js"), "../addon/home_service/views/order/components/select-goods.vue": () => import("./select-goods-655f2c08.js"), "../addon/home_service/views/order/components/select-member.vue": () => import("./select-member-655f2c08.js"), "../addon/home_service/views/order/components/select-orderlabel.vue": () => import("./select-orderlabel-a6e0cd2e.js"), "../addon/home_service/views/order/components/select-technician.vue": () => import("./select-technician-655f2c08.js"), "../addon/home_service/views/order/components/select-time.vue": () => import("./select-time-7d67a838.js"), "../addon/home_service/views/order/config.vue": () => import("./config-939b5be1.js"), "../addon/home_service/views/order/easy_select.vue": () => import("./easy_select-f527f147.js"), "../addon/home_service/views/order/easy_select_detail.vue": () => import("./easy_select_detail-bf896c17.js"), "../addon/home_service/views/order/evaluate.vue": () => import("./evaluate-c47b9a4e.js"), "../addon/home_service/views/order/evaluate_config.vue": () => import("./evaluate_config-0de93ee5.js"), "../addon/home_service/views/order/intent_config.vue": () => import("./intent_config-6a665843.js"), "../addon/home_service/views/order/lesson_order.vue": () => import("./lesson_order-655f2c08.js"), "../addon/home_service/views/order/lesson_order_confirm.vue": () => import("./lesson_order_confirm-655f2c08.js"), "../addon/home_service/views/order/order.vue": () => import("./order-a0b99560.js"), "../addon/home_service/views/order/order_detail.vue": () => import("./order_detail-1b0fb813.js"), "../addon/home_service/views/order/protection_settings.vue": () => import("./protection_settings-dc8a9a13.js"), "../addon/home_service/views/order/return_visit.vue": () => import("./return_visit-bb62ed87.js"), "../addon/home_service/views/order/tags.vue": () => import("./tags-08b37779.js"), "../addon/home_service/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/edit-goods-market-price.vue": () => import("./edit-goods-market-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/edit-goods-price.vue": () => import("./edit-goods-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-market-price.vue": () => import("./preview-goods-market-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-price.vue": () => import("./preview-goods-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/refund/refund.vue": () => import("./refund-6f07f6c3.js"), "../addon/home_service/views/report/customer_report.vue": () => import("./customer_report-f391b5b2.js"), "../addon/home_service/views/report/financial_report.vue": () => import("./financial_report-ee560e2c.js"), "../addon/home_service/views/report/member_report.vue": () => import("./member_report-8dde1d24.js"), "../addon/home_service/views/report/store_report.vue": () => import("./store_report-98868e02.js"), "../addon/home_service/views/report/technician_report.vue": () => import("./technician_report-e89f0b2c.js"), "../addon/home_service/views/store/add.vue": () => import("./add-38fd065b.js"), "../addon/home_service/views/store/detail.vue": () => import("./detail-48709548.js"), "../addon/home_service/views/store/edit.vue": () => import("./edit-73419a33.js"), "../addon/home_service/views/store/examine.vue": () => import("./examine-6a0ca7ec.js"), "../addon/home_service/views/store/examine_edit.vue": () => import("./examine_edit-d206163d.js"), "../addon/home_service/views/store/list.vue": () => import("./list-b0ffb798.js"), "../addon/home_service/views/store/technician.vue": () => import("./technician-655f2c08.js"), "../addon/home_service/views/technician/cityfare.vue": () => import("./cityfare-655f2c08.js"), "../addon/home_service/views/technician/cityfare_config.vue": () => import("./cityfare_config-7b2299d7.js"), "../addon/home_service/views/technician/components/dynamicCollapseForm/dynamicCollapseForm.vue": () => import("./dynamicCollapseForm-f043770f.js"), "../addon/home_service/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-cbb9c4b4.js"), "../addon/home_service/views/technician/detail.vue": () => import("./detail-c71eb4b1.js"), "../addon/home_service/views/technician/edit.vue": () => import("./edit-e4bc2b8b.js"), "../addon/home_service/views/technician/examine.vue": () => import("./examine-655f2c08.js"), "../addon/home_service/views/technician/examine_edit.vue": () => import("./examine_edit-04ab6b6c.js"), "../addon/home_service/views/technician/level.vue": () => import("./level-655f2c08.js"), "../addon/home_service/views/technician/level_edit.vue": () => import("./level_edit-c63db693.js"), "../addon/home_service/views/technician/list.vue": () => import("./list-0d1d7738.js"), "../addon/o2o/views/config/reserve.vue": () => import("./reserve-655f2c08.js"), "../addon/o2o/views/diy/components/edit-o2o-goods-list.vue": () => import("./edit-o2o-goods-list-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-member-info.vue": () => import("./edit-o2o-member-info-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-order-info.vue": () => import("./edit-o2o-order-info-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-search.vue": () => import("./edit-o2o-search-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-technician.vue": () => import("./edit-o2o-technician-9ffb527f.js").then((r) => r._), "../addon/o2o/views/goods/category.vue": () => import("./category-6a0ca7ec.js"), "../addon/o2o/views/goods/components/category-edit.vue": () => import("./category-edit-6a0ca7ec.js"), "../addon/o2o/views/goods/components/category-select-content.vue": () => import("./category-select-content-655f2c08.js"), "../addon/o2o/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-655f2c08.js"), "../addon/o2o/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-9565f8b8.js"), "../addon/o2o/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-76bd5d37.js"), "../addon/o2o/views/goods/edit.vue": () => import("./edit-e36f92d2.js"), "../addon/o2o/views/goods/list.vue": () => import("./list-3f1aed28.js"), "../addon/o2o/views/index.vue": () => import("./index-3a390ba4.js"), "../addon/o2o/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-6a0ca7ec.js"), "../addon/o2o/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-6a0ca7ec.js"), "../addon/o2o/views/order/components/order-export-select.vue": () => import("./order-export-select-655f2c08.js"), "../addon/o2o/views/order/config.vue": () => import("./config-6a0ca7ec.js"), "../addon/o2o/views/order/order.vue": () => import("./order-b4d7a9f3.js"), "../addon/o2o/views/order/order_detail.vue": () => import("./order_detail-56cc545e.js"), "../addon/o2o/views/order/reserve.vue": () => import("./reserve-81019b32.js"), "../addon/o2o/views/poster/components/edit-o2o-goods-image.vue": () => import("./edit-o2o-goods-image-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/edit-o2o-goods-name.vue": () => import("./edit-o2o-goods-name-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/edit-o2o-goods-price.vue": () => import("./edit-o2o-goods-price-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/preview-o2o-goods-image.vue": () => import("./preview-o2o-goods-image-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/preview-o2o-goods-name.vue": () => import("./preview-o2o-goods-name-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/preview-o2o-goods-price.vue": () => import("./preview-o2o-goods-price-9ffb527f.js").then((r) => r._), "../addon/o2o/views/refund/detail.vue": () => import("./detail-655f2c08.js"), "../addon/o2o/views/refund/refund.vue": () => import("./refund-655f2c08.js"), "../addon/o2o/views/site_index.vue": () => import("./site_index-655f2c08.js"), "../addon/o2o/views/technician/components/edit-position.vue": () => import("./edit-position-655f2c08.js"), "../addon/o2o/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-c795393f.js"), "../addon/o2o/views/technician/edit.vue": () => import("./edit-65974020.js"), "../addon/o2o/views/technician/list.vue": () => import("./list-16d80079.js"), "../addon/o2o/views/technician/position.vue": () => import("./position-655f2c08.js"), "../addon/recharge/views/order/components/recharge-detail.vue": () => import("./recharge-detail-655f2c08.js"), "../addon/recharge/views/order/detail.vue": () => import("./detail-7ac972e3.js"), "../addon/recharge/views/order/list.vue": () => import("./list-122e19c0.js"), "../addon/recharge/views/order/refund.vue": () => import("./refund-6a0ca7ec.js"), "../addon/recharge/views/package/components/detail-growth.vue": () => import("./detail-growth-5dd9e56e.js"), "../addon/recharge/views/package/components/detail-points.vue": () => import("./detail-points-61b4bd78.js"), "../addon/recharge/views/package/components/gift-growth.vue": () => import("./gift-growth-df22ac84.js"), "../addon/recharge/views/package/components/gift-points.vue": () => import("./gift-points-e3c8541c.js"), "../addon/recharge/views/package/components/package-gift.vue": () => import("./package-gift-655f2c08.js"), "../addon/recharge/views/package/config.vue": () => import("./config-189db545.js"), "../addon/recharge/views/package/detail.vue": () => import("./detail-6a0ca7ec.js"), "../addon/recharge/views/package/edit.vue": () => import("./edit-afba516b.js"), "../addon/recharge/views/package/list.vue": () => import("./list-7da0b282.js"), "../addon/tk_business/views/agent/agent.vue": () => import("./agent-8c954e5e.js"), "../addon/tk_business/views/agent/components/agent-edit.vue": () => import("./agent-edit-655f2c08.js"), "../addon/tk_business/views/agentlevel/agentlevel.vue": () => import("./agentlevel-8e272ded.js"), "../addon/tk_business/views/agentlevel/components/agentlevel-edit.vue": () => import("./agentlevel-edit-655f2c08.js"), "../addon/tk_business/views/components/sku.vue": () => import("./sku-7f9493d5.js"), "../addon/tk_business/views/config/index.vue": () => import("./index-655f2c08.js"), "../addon/tk_business/views/order/order.vue": () => import("./order-5be45570.js"), "../addon/tk_business/views/order/order_edit.vue": () => import("./order_edit-655f2c08.js"), "../addon/tk_business/views/package/components/package-edit.vue": () => import("./package-edit-655f2c08.js"), "../addon/tk_business/views/package/package.vue": () => import("./package-e1a47a34.js"), "../addon/tk_business/views/package/package_edit.vue": () => import("./package_edit-655f2c08.js"), "../addon/tk_business/views/packageagent/components/packageagent-edit.vue": () => import("./packageagent-edit-655f2c08.js"), "../addon/tk_business/views/packageagent/packageagent.vue": () => import("./packageagent-74fa0795.js"), "../addon/tk_business/views/platform/components/dianda.vue": () => import("./dianda-655f2c08.js"), "../addon/tk_business/views/platform/components/eweishop.vue": () => import("./eweishop-655f2c08.js"), "../addon/tk_business/views/platform/components/qdy.vue": () => import("./qdy-655f2c08.js"), "../addon/tk_business/views/platform/platform.vue": () => import("./platform-655f2c08.js"), "../addon/tk_business/views/project/project.vue": () => import("./project-b14cfb8d.js"), "../addon/tk_business/views/project/project_edit.vue": () => import("./project_edit-df967a0c.js"), "../addon/tk_business/views/projectcat/components/projectcat-edit.vue": () => import("./projectcat-edit-655f2c08.js"), "../addon/tk_business/views/projectcat/projectcat.vue": () => import("./projectcat-b7152628.js"), "../addon/tk_business/views/projectuser/components/projectuser-edit.vue": () => import("./projectuser-edit-655f2c08.js"), "../addon/tk_business/views/projectuser/projectuser.vue": () => import("./projectuser-598db313.js"), "../addon/tk_business/views/update/index.vue": () => import("./index-14f81ad5.js"), "../addon/tk_business/views/user/components/user-edit.vue": () => import("./user-edit-655f2c08.js"), "../addon/tk_business/views/user/user.vue": () => import("./user-3d6fee81.js") }), addonLayoutModules = /* @__PURE__ */ Object.assign({ "../addon/home_service/layout/index.vue": () => import("./index-7ac972e3.js"), "../addon/o2o/layout/index.vue": () => import("./index-6a0ca7ec.js") });
async function importProdModule(r) {
  try {
    const i = await import(adminUrl((r.startsWith("./"), r)));
    return i.default ?? i;
  } catch {
    return null;
  }
}
function loadAddonView(r, s) {
  return r ? async () => {
    var i;
    if (await ensureAddonProdReady(), !isAddonInstalled(r))
      return console.error(`[loadAddonView] addon "${r}" not installed. Installed:`, getInstalledAddonKeys()), load404();
    try {
      const a = await loadAddonModule(r);
      if (!a)
        return console.error(`[loadAddonView] addon "${r}" module loaded as null/undefined`), load404();
      const c = (i = a.views) == null ? void 0 : i[s];
      if (!c) {
        const u = Object.keys(a.views || {});
        return console.error(`[loadAddonView] addon="${r}" viewPath="${s}" NOT FOUND. Available (${u.length}):`, u.slice(0, 10), u.length > 10 ? `... and ${u.length - 10} more` : ""), load404();
      }
      try {
        return await c();
      } catch (u) {
        return console.error(`[loadAddonView] addon="${r}" viewPath="${s}" loader threw:`, u), load404();
      }
    } catch (a) {
      return console.error(`[loadAddonView] addon="${r}" module import failed:`, a), load404();
    }
  } : () => load404();
}
function loadAddonComponent(r, s, i) {
  const a = `${s}/${i}`.replace(/\/+/g, "/");
  return async () => {
    if (await ensureAddonProdReady(), !isAddonInstalled(r))
      return null;
    try {
      const c = await loadAddonModule(r);
      if (!c)
        return null;
      const u = c.components;
      if (!u)
        return null;
      const l = u[a];
      return l ? await l() : null;
    } catch {
      return null;
    }
  };
}
function loadAddonLayout(r) {
  return async () => {
    var a;
    if (await ensureAddonProdReady(), !isAddonInstalled(r))
      return load404();
    const s = (a = getProdManifests()[r]) == null ? void 0 : a.layout;
    if (!s)
      return load404();
    const i = await importProdModule(s);
    return i ? { default: i } : load404();
  };
}
const coreVueModules$1 = {
  .../* @__PURE__ */ Object.assign({ "../app/components/cloud-build/index.vue": () => import("./index-5601d2ca.js"), "../app/components/upgrade-log/index.vue": () => import("./index-4a3b9943.js"), "../app/components/upgrade/index.vue": () => import("./index-f4999ccb.js"), "../app/components/user-info-edit/index.vue": () => import("./index-de7ceb48.js"), "../app/components/weappupload/index.vue": () => import("./index-9b91187b.js"), "../app/views/app/authorize.vue": () => import("./authorize-3bad57d2.js"), "../app/views/app/index.vue": () => import("./index-f13acd4b.js"), "../app/views/app/marketing.vue": () => import("./marketing-c42b7740.js"), "../app/views/app/upgrade.vue": () => import("./upgrade-d46d756a.js"), "../app/views/auth/components/edit-menu.vue": () => import("./edit-menu-794d4c86.js"), "../app/views/auth/components/edit-role.vue": () => import("./edit-role-3423acbc.js"), "../app/views/auth/components/edit-user.vue": () => import("./edit-user-8bf8d6a2.js"), "../app/views/auth/components/select-menu-item.vue": () => import("./select-menu-item-65e666c1.js"), "../app/views/auth/components/user-log-detail.vue": () => import("./user-log-detail-12e3013e.js"), "../app/views/auth/log.vue": () => import("./log-47323a5a.js"), "../app/views/auth/menu.vue": () => import("./menu-e5b92bf3.js"), "../app/views/auth/role.vue": () => import("./role-55575784.js"), "../app/views/auth/site_menu.vue": () => import("./site_menu-c2abd0c7.js"), "../app/views/auth/user.vue": () => import("./user-03f743ef.js"), "../app/views/channel/aliapp/access.vue": () => import("./access-845067b1.js"), "../app/views/channel/aliapp/config.vue": () => import("./config-3ac1a4e4.js"), "../app/views/channel/aliapp/course.vue": () => import("./course-b4388707.js"), "../app/views/channel/app/access.vue": () => import("./access-a78e14ac.js"), "../app/views/channel/app/components/app-version-edit.vue": () => import("./app-version-edit-03f164a9.js"), "../app/views/channel/app/components/generate-sing-cert.vue": () => import("./generate-sing-cert-68da952b.js"), "../app/views/channel/app/config.vue": () => import("./config-9b5d310f.js"), "../app/views/channel/app/version.vue": () => import("./version-3659d92c.js"), "../app/views/channel/h5/config.vue": () => import("./config-12bd4951.js"), "../app/views/channel/pc/config.vue": () => import("./config-e441c6dc.js"), "../app/views/channel/weapp/access.vue": () => import("./access-416f7751.js"), "../app/views/channel/weapp/code.vue": () => import("./code-a8de72c3.js"), "../app/views/channel/weapp/components/modify-domain.vue": () => import("./modify-domain-560e499c.js"), "../app/views/channel/weapp/components/modify-privacy-agreement.vue": () => import("./modify-privacy-agreement-897d3a29.js"), "../app/views/channel/weapp/components/setting-list.vue": () => import("./setting-list-82ec434f.js"), "../app/views/channel/weapp/config.vue": () => import("./config-e6d20b86.js"), "../app/views/channel/weapp/course.vue": () => import("./course-b06b5a1c.js"), "../app/views/channel/weapp/template.vue": () => import("./template-10307c1c.js"), "../app/views/channel/wechat/access.vue": () => import("./access-ffb320b0.js"), "../app/views/channel/wechat/components/menu-form.vue": () => import("./menu-form-b0f09013.js"), "../app/views/channel/wechat/components/news-card.vue": () => import("./news-card-8b1471ef.js"), "../app/views/channel/wechat/components/reply-form.vue": () => import("./reply-form-01b9d16b.js"), "../app/views/channel/wechat/components/select-wechat-media.vue": () => import("./select-wechat-media-c659643d.js"), "../app/views/channel/wechat/components/upload-media.vue": () => import("./upload-media-539397f5.js"), "../app/views/channel/wechat/config.vue": () => import("./config-9215af23.js"), "../app/views/channel/wechat/course.vue": () => import("./course-1e552719.js"), "../app/views/channel/wechat/keyword_reply_edit.vue": () => import("./keyword_reply_edit-5bff8c84.js"), "../app/views/channel/wechat/menu.vue": () => import("./menu-5ad32413.js"), "../app/views/channel/wechat/reply.vue": () => import("./reply-8b2083c8.js"), "../app/views/channel/wechat/template.vue": () => import("./template-dd40015b.js"), "../app/views/dict/components/dict.vue": () => import("./dict-475a9a63.js"), "../app/views/dict/components/edit.vue": () => import("./edit-8a5eca51.js"), "../app/views/dict/list.vue": () => import("./list-34fcabd4.js"), "../app/views/diy/components/add-theme.vue": () => import("./add-theme-9e73b24a.js").then((r) => r.a), "../app/views/diy/components/edit-active-cube.vue": () => import("./edit-active-cube-a2f5e283.js").then((r) => r._), "../app/views/diy/components/edit-carousel-search.vue": () => import("./edit-carousel-search-4deeb582.js").then((r) => r._), "../app/views/diy/components/edit-float-btn.vue": () => import("./edit-float-btn-9fa69754.js").then((r) => r._), "../app/views/diy/components/edit-graphic-nav.vue": () => import("./edit-graphic-nav-8cc1a73c.js").then((r) => r._), "../app/views/diy/components/edit-horz-blank.vue": () => import("./edit-horz-blank-a757a7c0.js").then((r) => r._), "../app/views/diy/components/edit-horz-line.vue": () => import("./edit-horz-line-02e169d2.js").then((r) => r._), "../app/views/diy/components/edit-hot-area.vue": () => import("./edit-hot-area-8266dcdf.js").then((r) => r._), "../app/views/diy/components/edit-image-ads.vue": () => import("./edit-image-ads-04d57f1b.js").then((r) => r._), "../app/views/diy/components/edit-member-info.vue": () => import("./edit-member-info-9eca8d83.js").then((r) => r._), "../app/views/diy/components/edit-member-level.vue": () => import("./edit-member-level-db6676f3.js").then((r) => r._), "../app/views/diy/components/edit-notice.vue": () => import("./edit-notice-f81f9efc.js").then((r) => r._), "../app/views/diy/components/edit-page.vue": () => import("./edit-page-9c682989.js").then((r) => r._), "../app/views/diy/components/edit-picture-show.vue": () => import("./edit-picture-show-e3537134.js").then((r) => r._), "../app/views/diy/components/edit-rich-text.vue": () => import("./edit-rich-text-aacb9e29.js").then((r) => r._), "../app/views/diy/components/edit-rubik-cube.vue": () => import("./edit-rubik-cube-dce21357.js").then((r) => r._), "../app/views/diy/components/edit-text.vue": () => import("./edit-text-8265aef2.js").then((r) => r._), "../app/views/diy/components/edit-theme.vue": () => import("./edit-theme-1779de6c.js").then((r) => r.a), "../app/views/diy/components/tabbar-select-popup.vue": () => import("./tabbar-select-popup-a7f96dea.js").then((r) => r._), "../app/views/diy/components/theme-list.vue": () => import("./theme-list-860c4dc3.js").then((r) => r._), "../app/views/diy/edit.vue": () => import("./edit-affa8112.js"), "../app/views/diy/index.vue": () => import("./index-8c62bc52.js"), "../app/views/diy/list.vue": () => import("./list-744d9230.js"), "../app/views/diy/member.vue": () => import("./member-1a2808ee.js"), "../app/views/diy/route.vue": () => import("./route-d0a00106.js"), "../app/views/diy/tabbar.vue": () => import("./tabbar-89757e39.js"), "../app/views/diy/tabbar_edit.vue": () => import("./tabbar_edit-80109d53.js"), "../app/views/diy/theme_style.vue": () => import("./theme_style-f86661eb.js"), "../app/views/diy_form/components/detail-form-image.vue": () => import("./detail-form-image-d4730757.js").then((r) => r._), "../app/views/diy_form/components/detail-form-render.vue": () => import("./detail-form-render-645a4e04.js").then((r) => r._), "../app/views/diy_form/components/edit-form-address.vue": () => import("./edit-form-address-a6712200.js").then((r) => r._), "../app/views/diy_form/components/edit-form-checkbox.vue": () => import("./edit-form-checkbox-ae613f7f.js").then((r) => r._), "../app/views/diy_form/components/edit-form-date-scope.vue": () => import("./edit-form-date-scope-7e389d36.js").then((r) => r._), "../app/views/diy_form/components/edit-form-date.vue": () => import("./edit-form-date-6e1993ea.js").then((r) => r._), "../app/views/diy_form/components/edit-form-email.vue": () => import("./edit-form-email-95bd77bb.js").then((r) => r._), "../app/views/diy_form/components/edit-form-file.vue": () => import("./edit-form-file-fd88fd6b.js").then((r) => r._), "../app/views/diy_form/components/edit-form-identity.vue": () => import("./edit-form-identity-0a63fb2d.js").then((r) => r._), "../app/views/diy_form/components/edit-form-image.vue": () => import("./edit-form-image-84dc6030.js").then((r) => r._), "../app/views/diy_form/components/edit-form-input.vue": () => import("./edit-form-input-ae1a2c01.js").then((r) => r._), "../app/views/diy_form/components/edit-form-location.vue": () => import("./edit-form-location-4e81ba5b.js").then((r) => r._), "../app/views/diy_form/components/edit-form-mobile.vue": () => import("./edit-form-mobile-89d88b72.js").then((r) => r._), "../app/views/diy_form/components/edit-form-number.vue": () => import("./edit-form-number-191d6572.js").then((r) => r._), "../app/views/diy_form/components/edit-form-radio.vue": () => import("./edit-form-radio-7c07bfa1.js").then((r) => r._), "../app/views/diy_form/components/edit-form-submit.vue": () => import("./edit-form-submit-0ce2311c.js").then((r) => r._), "../app/views/diy_form/components/edit-form-table.vue": () => import("./edit-form-table-564b27a3.js").then((r) => r._), "../app/views/diy_form/components/edit-form-textarea.vue": () => import("./edit-form-textarea-841ab073.js").then((r) => r._), "../app/views/diy_form/components/edit-form-time-scope.vue": () => import("./edit-form-time-scope-a8000689.js").then((r) => r._), "../app/views/diy_form/components/edit-form-time.vue": () => import("./edit-form-time-7ba0db3b.js").then((r) => r._), "../app/views/diy_form/components/edit-form-video.vue": () => import("./edit-form-video-204956d2.js").then((r) => r._), "../app/views/diy_form/components/edit-form-wechat-name.vue": () => import("./edit-form-wechat-name-12b45dd3.js").then((r) => r._), "../app/views/diy_form/components/form-select-content.vue": () => import("./form-select-content-0766ab22.js").then((r) => r._), "../app/views/diy_form/components/form-submit-popup.vue": () => import("./form-submit-popup-f541ad3e.js").then((r) => r._), "../app/views/diy_form/components/form-write-popup.vue": () => import("./form-write-popup-b297ec0a.js").then((r) => r._), "../app/views/diy_form/edit.vue": () => import("./edit-59fb64d1.js"), "../app/views/diy_form/list.vue": () => import("./list-228d9334.js"), "../app/views/diy_form/records.vue": () => import("./records-c7608089.js"), "../app/views/error/404.vue": () => import("./404-4e4ba735.js"), "../app/views/finance/account.vue": () => import("./account-4d0e4c15.js"), "../app/views/finance/cash_out.vue": () => import("./cash_out-22953d14.js"), "../app/views/finance/components/refund-detail.vue": () => import("./refund-detail-0604d455.js"), "../app/views/finance/offlinepay.vue": () => import("./offlinepay-5c6b31c5.js"), "../app/views/finance/pay_detail.vue": () => import("./pay_detail-f9a28352.js"), "../app/views/finance/pay_refund.vue": () => import("./pay_refund-0f9469e5.js"), "../app/views/finance/refund_detail.vue": () => import("./refund_detail-786ffd4c.js"), "../app/views/home/edit_personal.vue": () => import("./edit_personal-ee81c149.js"), "../app/views/home/index.vue": () => import("./index-930b0678.js"), "../app/views/home/personal.vue": () => import("./personal-b321f22a.js"), "../app/views/index/app_manage.vue": () => import("./app_manage-4ca8185f.js"), "../app/views/index/index.vue": () => import("./index-cf52fab7.js"), "../app/views/index/preview.vue": () => import("./preview-bcb7cc9d.js"), "../app/views/index/store.vue": () => import("./store-1830fc2a.js"), "../app/views/index/tools.vue": () => import("./tools-11da0110.js"), "../app/views/index/wxoplatform_callback.vue": () => import("./wxoplatform_callback-537ab4b0.js"), "../app/views/login/index.vue": () => import("./index-ff686aff.js"), "../app/views/marketing/components/sign-continue.vue": () => import("./sign-continue-d9b1720a.js"), "../app/views/marketing/components/sign-day.vue": () => import("./sign-day-0171196e.js"), "../app/views/marketing/components/verify-detail.vue": () => import("./verify-detail-432c96e9.js"), "../app/views/marketing/sign_config.vue": () => import("./sign_config-68070ca6.js"), "../app/views/marketing/sign_list.vue": () => import("./sign_list-039d028a.js"), "../app/views/marketing/verifier.vue": () => import("./verifier-1715adfc.js"), "../app/views/marketing/verify.vue": () => import("./verify-aff02a58.js"), "../app/views/marketing/verify_detail.vue": () => import("./verify_detail-3a770cfc.js"), "../app/views/marketing/verify_index.vue": () => import("./verify_index-03d21b97.js"), "../app/views/member/balance.vue": () => import("./balance-ed3465db.js"), "../app/views/member/commission.vue": () => import("./commission-012eedca.js"), "../app/views/member/components/add-member.vue": () => import("./add-member-df7c63bf.js"), "../app/views/member/components/benefits-discount.vue": () => import("./benefits-discount-92bf3246.js"), "../app/views/member/components/detail-member.vue": () => import("./detail-member-f2c6c091.js"), "../app/views/member/components/edit-label.vue": () => import("./edit-label-3cc96831.js"), "../app/views/member/components/edit-member.vue": () => import("./edit-member-d8a4faaf.js"), "../app/views/member/components/gift-balance.vue": () => import("./gift-balance-5578d7bc.js"), "../app/views/member/components/gift-point.vue": () => import("./gift-point-61d39e79.js"), "../app/views/member/components/growth-rule-register.vue": () => import("./growth-rule-register-578dafc0.js"), "../app/views/member/components/member-balance-edit.vue": () => import("./member-balance-edit-460330e0.js"), "../app/views/member/components/member-balance-info.vue": () => import("./member-balance-info-a3ae24e5.js"), "../app/views/member/components/member-benefits.vue": () => import("./member-benefits-b8908d83.js"), "../app/views/member/components/member-commission-info.vue": () => import("./member-commission-info-e1ffa4ff.js"), "../app/views/member/components/member-gift.vue": () => import("./member-gift-1c92533c.js"), "../app/views/member/components/member-money-info.vue": () => import("./member-money-info-f20fba50.js"), "../app/views/member/components/member-point-edit.vue": () => import("./member-point-edit-c34ad1ec.js"), "../app/views/member/components/member-point-info.vue": () => import("./member-point-info-66700d34.js"), "../app/views/member/components/point-rule-register.vue": () => import("./point-rule-register-cb4dec30.js"), "../app/views/member/growth.vue": () => import("./growth-3e4dd89d.js"), "../app/views/member/label.vue": () => import("./label-bbad8d26.js"), "../app/views/member/level.vue": () => import("./level-e8ce551c.js"), "../app/views/member/level_edit.vue": () => import("./level_edit-d1a34b06.js"), "../app/views/member/member.vue": () => import("./member-0cd0ba51.js"), "../app/views/member/member_detail.vue": () => import("./member_detail-ce94ef50.js"), "../app/views/member/point.vue": () => import("./point-a6ee4f1c.js"), "../app/views/poster/components/edit-draw.vue": () => import("./edit-draw-bec882c7.js").then((r) => r._), "../app/views/poster/components/edit-friendspay-message.vue": () => import("./edit-friendspay-message-319e8a86.js").then((r) => r._), "../app/views/poster/components/edit-friendspay-money.vue": () => import("./edit-friendspay-money-751e0db8.js").then((r) => r._), "../app/views/poster/components/edit-headimg.vue": () => import("./edit-headimg-c5098257.js").then((r) => r._), "../app/views/poster/components/edit-image.vue": () => import("./edit-image-321353ad.js").then((r) => r._), "../app/views/poster/components/edit-nickname.vue": () => import("./edit-nickname-86bfb3c7.js").then((r) => r._), "../app/views/poster/components/edit-page.vue": () => import("./edit-page-6a65d5ec.js").then((r) => r._), "../app/views/poster/components/edit-qrcode.vue": () => import("./edit-qrcode-94dd37c8.js").then((r) => r._), "../app/views/poster/components/edit-text.vue": () => import("./edit-text-15e56352.js").then((r) => r._), "../app/views/poster/components/preview-draw.vue": () => import("./preview-draw-c5c041ae.js").then((r) => r._), "../app/views/poster/components/preview-friendspay-message.vue": () => import("./preview-friendspay-message-fc807b28.js").then((r) => r._), "../app/views/poster/components/preview-friendspay-money.vue": () => import("./preview-friendspay-money-daa89af1.js").then((r) => r._), "../app/views/poster/components/preview-headimg.vue": () => import("./preview-headimg-6e2fcfdd.js").then((r) => r._), "../app/views/poster/components/preview-image.vue": () => import("./preview-image-9ee49fb0.js").then((r) => r._), "../app/views/poster/components/preview-nickname.vue": () => import("./preview-nickname-03d98974.js").then((r) => r._), "../app/views/poster/components/preview-qrcode.vue": () => import("./preview-qrcode-26046ddb.js").then((r) => r._), "../app/views/poster/components/preview-text.vue": () => import("./preview-text-28da4f30.js").then((r) => r._), "../app/views/poster/edit.vue": () => import("./edit-c46db85d.js"), "../app/views/poster/list.vue": () => import("./list-36759fa1.js"), "../app/views/printer/edit.vue": () => import("./edit-9bf68dcd.js"), "../app/views/printer/list.vue": () => import("./list-cbe25f9a.js"), "../app/views/printer/template_edit.vue": () => import("./template_edit-d89a6d60.js"), "../app/views/printer/template_list.vue": () => import("./template_list-a13e4a04.js"), "../app/views/setting/adminlogin.vue": () => import("./adminlogin-93b0b8b3.js"), "../app/views/setting/agreement.vue": () => import("./agreement-e5a0f259.js"), "../app/views/setting/agreement_edit.vue": () => import("./agreement_edit-63cee4ce.js"), "../app/views/setting/cash_out.vue": () => import("./cash_out-62f9ec77.js"), "../app/views/setting/components/cron-info.vue": () => import("./cron-info-3a5c0d0c.js"), "../app/views/setting/components/notice-records-info.vue": () => import("./notice-records-info-53680879.js"), "../app/views/setting/components/notice-sms.vue": () => import("./notice-sms-c58fd875.js"), "../app/views/setting/components/notice-weapp.vue": () => import("./notice-weapp-9fbd5de1.js"), "../app/views/setting/components/notice-wechat.vue": () => import("./notice-wechat-95453192.js"), "../app/views/setting/components/pay-alipay.vue": () => import("./pay-alipay-901b1b51.js"), "../app/views/setting/components/pay-friendspay.vue": () => import("./pay-friendspay-9f3dca1a.js"), "../app/views/setting/components/pay-offlinepay.vue": () => import("./pay-offlinepay-63c4434a.js"), "../app/views/setting/components/pay-wechatpay.vue": () => import("./pay-wechatpay-b192793b.js"), "../app/views/setting/components/sms-ali.vue": () => import("./sms-ali-5a2c4238.js"), "../app/views/setting/components/sms-niu.vue": () => import("./sms-niu-575f4875.js"), "../app/views/setting/components/sms-records-info.vue": () => import("./sms-records-info-108199ee.js"), "../app/views/setting/components/sms-tencent.vue": () => import("./sms-tencent-68b37416.js"), "../app/views/setting/components/sms_niu_login.vue": () => import("./sms_niu_login-198bc6e5.js"), "../app/views/setting/components/sms_recharge.vue": () => import("./sms_recharge-f1336354.js"), "../app/views/setting/components/sms_recharge_record.vue": () => import("./sms_recharge_record-754d6e34.js"), "../app/views/setting/components/sms_send.vue": () => import("./sms_send-c8da393c.js"), "../app/views/setting/components/sms_signature.vue": () => import("./sms_signature-80440559.js"), "../app/views/setting/components/sms_template.vue": () => import("./sms_template-5a097be0.js"), "../app/views/setting/components/storage-ali.vue": () => import("./storage-ali-c8d19957.js"), "../app/views/setting/components/storage-local.vue": () => import("./storage-local-82327ea8.js"), "../app/views/setting/components/storage-qiniu.vue": () => import("./storage-qiniu-e4f6c661.js"), "../app/views/setting/components/storage-tencent.vue": () => import("./storage-tencent-df0e5500.js"), "../app/views/setting/copyright.vue": () => import("./copyright-a923100b.js"), "../app/views/setting/developer_token.vue": () => import("./developer_token-8fe3097a.js"), "../app/views/setting/export.vue": () => import("./export-b9a42e44.js"), "../app/views/setting/growth_rule.vue": () => import("./growth_rule-6d03f668.js"), "../app/views/setting/layout.vue": () => import("./layout-c6e55220.js"), "../app/views/setting/login.vue": () => import("./login-cd8aa48f.js"), "../app/views/setting/map.vue": () => import("./map-c62c88a4.js"), "../app/views/setting/member.vue": () => import("./member-38b51e0d.js"), "../app/views/setting/notice.vue": () => import("./notice-7e812c0e.js"), "../app/views/setting/notice_records.vue": () => import("./notice_records-ceca70f4.js"), "../app/views/setting/oplatform.vue": () => import("./oplatform-35bc8b90.js"), "../app/views/setting/pay.vue": () => import("./pay-17cd51a9.js"), "../app/views/setting/point_rule.vue": () => import("./point_rule-3f0472ee.js"), "../app/views/setting/sms.vue": () => import("./sms-bec4cebd.js"), "../app/views/setting/sms_niu.vue": () => import("./sms_niu-9b6f4546.js"), "../app/views/setting/sms_niu_pay_result.vue": () => import("./sms_niu_pay_result-05b06747.js"), "../app/views/setting/sms_records.vue": () => import("./sms_records-2be38c45.js"), "../app/views/setting/storage.vue": () => import("./storage-8a7fd4b4.js"), "../app/views/setting/system.vue": () => import("./system-31c85e6d.js"), "../app/views/setting/transfer.vue": () => import("./transfer-faa54e2b.js"), "../app/views/setting/transfer_scene.vue": () => import("./transfer_scene-6a29653d.js"), "../app/views/setting/weapp.vue": () => import("./weapp-da46ba45.js"), "../app/views/site/components/create-site-limit.vue": () => import("./create-site-limit-971ef285.js"), "../app/views/site/components/edit-site.vue": () => import("./edit-site-3f4854b1.js"), "../app/views/site/components/user-edit.vue": () => import("./user-edit-42a8da54.js"), "../app/views/site/components/user-info.vue": () => import("./user-info-6ac9a5e9.js"), "../app/views/site/group.vue": () => import("./group-e30ffd07.js"), "../app/views/site/group_edit.vue": () => import("./group_edit-1c01d77e.js"), "../app/views/site/info.vue": () => import("./info-cd2d51eb.js"), "../app/views/site/list.vue": () => import("./list-e27197ba.js"), "../app/views/site/manage.vue": () => import("./manage-1878cab0.js"), "../app/views/site/user.vue": () => import("./user-d15d2f89.js"), "../app/views/site/user_info.vue": () => import("./user_info-7e77b80c.js"), "../app/views/tools/addon/edit.vue": () => import("./edit-7f451eff.js"), "../app/views/tools/addon/index.vue": () => import("./index-009fd0af.js"), "../app/views/tools/addon/list.vue": () => import("./list-9bad95b9.js"), "../app/views/tools/attachment.vue": () => import("./attachment-5c98dcd9.js"), "../app/views/tools/backup_records.vue": () => import("./backup_records-40ff74da.js"), "../app/views/tools/cloud_compile.vue": () => import("./cloud_compile-b5d55351.js"), "../app/views/tools/code/components/add-table.vue": () => import("./add-table-a0dff495.js"), "../app/views/tools/code/components/edit-associated.vue": () => import("./edit-associated-2087c0a2.js"), "../app/views/tools/code/components/edit-verify.vue": () => import("./edit-verify-f4a59ea0.js"), "../app/views/tools/code/components/edit-view-type.vue": () => import("./edit-view-type-02f64ec8.js"), "../app/views/tools/code/edit.vue": () => import("./edit-c60a3242.js"), "../app/views/tools/code/index.vue": () => import("./index-9888ac68.js"), "../app/views/tools/code/list.vue": () => import("./list-f3ae67f8.js"), "../app/views/tools/detection.vue": () => import("./detection-fdf8dadd.js"), "../app/views/tools/schedule.vue": () => import("./schedule-c70e24d3.js"), "../app/views/tools/schedule_log.vue": () => import("./schedule_log-0ab2a5f4.js"), "../app/views/tools/updatecache.vue": () => import("./updatecache-bc6a0cd2.js"), "../app/views/tools/upgrade_records.vue": () => import("./upgrade_records-2e64f7d6.js"), "../app/views/wxoplatform/setting.vue": () => import("./setting-9270a209.js"), "../app/views/wxoplatform/weapp_version.vue": () => import("./weapp_version-4d260ac8.js") }),
  .../* @__PURE__ */ Object.assign({ "../components/diy-link/index.vue": () => import("./index-5208c22c.js"), "../components/diy-page/index.vue": () => Promise.resolve().then(() => index$4), "../components/editor/index.vue": () => Promise.resolve().then(() => index), "../components/export-sure/index.vue": () => import("./index-9d41ce39.js"), "../components/heat-map/index.vue": () => import("./index-e700dbbe.js"), "../components/icon/index.vue": () => import("./index-9c1a7b4f.js"), "../components/map-selector/index.vue": () => Promise.resolve().then(() => index$2), "../components/markdown/index.vue": () => import("./index-a10bd47d.js"), "../components/popover-input/index.vue": () => import("./index-6c1714ed.js"), "../components/range-input/index.vue": () => import("./index-6f9975ac.js"), "../components/select-area/index.vue": () => import("./index-3413721a.js"), "../components/select-icon/index.vue": () => import("./index-5cd765b8.js"), "../components/spread-popup/index.vue": () => import("./index-b0ba426a.js"), "../components/upload-attachment/attachment.vue": () => import("./attachment-403a394c.js"), "../components/upload-attachment/index.vue": () => import("./index-7222265b.js"), "../components/upload-audio/index.vue": () => import("./index-d906999c.js"), "../components/upload-file/index.vue": () => import("./index-9d6777d8.js"), "../components/upload-image/index.vue": () => Promise.resolve().then(() => index$6), "../components/upload-video/index.vue": () => import("./index-746a8b71.js"), "../components/verifition/Verify.vue": () => import("./Verify-b38e1560.js"), "../components/verifition/Verify/VerifyPoints.vue": () => import("./VerifyPoints-9a0b9500.js"), "../components/verifition/Verify/VerifySlide.vue": () => import("./VerifySlide-2f2cec7a.js"), "../components/video-player/index.vue": () => import("./index-2ea3bff9.js") }),
  .../* @__PURE__ */ Object.assign({ "../layout/admin/components/aside/index.vue": () => import("./index-2a278f8c.js"), "../layout/admin/components/aside/menu-item.vue": () => import("./menu-item-c998fabb.js"), "../layout/admin/components/aside/side.vue": () => import("./side-75850197.js"), "../layout/admin/components/header/index.vue": () => import("./index-1e22fc5e.js"), "../layout/admin/components/header/layout-setting.vue": () => import("./layout-setting-f11002e6.js"), "../layout/admin/components/header/message.vue": () => import("./message-3633a5d2.js"), "../layout/admin/components/header/switch-lang.vue": () => import("./switch-lang-1264f566.js"), "../layout/admin/components/header/user-info.vue": () => import("./user-info-b278e340.js"), "../layout/admin/components/tabs.vue": () => import("./tabs-c52d49d1.js"), "../layout/admin/index.vue": () => import("./index-e30fcaa2.js"), "../layout/admin_simplicity/components/aside/index.vue": () => import("./index-df7ba095.js"), "../layout/admin_simplicity/components/aside/menu-item.vue": () => import("./menu-item-27f74bcc.js"), "../layout/admin_simplicity/components/aside/side.vue": () => import("./side-6e55827d.js"), "../layout/admin_simplicity/components/header/index.vue": () => import("./index-1cb46549.js"), "../layout/admin_simplicity/components/header/layout-setting.vue": () => import("./layout-setting-c02300e4.js"), "../layout/admin_simplicity/components/header/message.vue": () => import("./message-f9124da5.js"), "../layout/admin_simplicity/components/header/switch-lang.vue": () => import("./switch-lang-514c1acb.js"), "../layout/admin_simplicity/components/header/user-info.vue": () => import("./user-info-5e9c37c3.js"), "../layout/admin_simplicity/components/tabs.vue": () => import("./tabs-c4e14fa7.js"), "../layout/admin_simplicity/index.vue": () => import("./index-bc4bd733.js"), "../layout/bussiness/components/aside/index.vue": () => import("./index-7a63102e.js"), "../layout/bussiness/components/aside/menu-item.vue": () => import("./menu-item-b2a6ed4d.js"), "../layout/bussiness/components/aside/side.vue": () => import("./side-c07e8a34.js"), "../layout/bussiness/components/header/index.vue": () => import("./index-31ba6301.js"), "../layout/bussiness/components/header/layout-setting.vue": () => import("./layout-setting-876c623e.js"), "../layout/bussiness/components/header/switch-lang.vue": () => import("./switch-lang-c3fa63c7.js"), "../layout/bussiness/components/header/user-info.vue": () => import("./user-info-894c5a45.js"), "../layout/bussiness/components/tabs.vue": () => import("./tabs-3e649827.js"), "../layout/bussiness/index.vue": () => import("./index-327f00d0.js"), "../layout/darkside/components/aside/index.vue": () => import("./index-8111e6c9.js"), "../layout/darkside/components/aside/menu-item.vue": () => import("./menu-item-0ff7f8c3.js"), "../layout/darkside/components/aside/side.vue": () => import("./side-6c40d26b.js"), "../layout/darkside/components/header/index.vue": () => import("./index-526c100d.js"), "../layout/darkside/components/header/layout-setting.vue": () => import("./layout-setting-b505d065.js"), "../layout/darkside/components/header/switch-lang.vue": () => import("./switch-lang-321074db.js"), "../layout/darkside/components/header/user-info.vue": () => import("./user-info-e85e1915.js"), "../layout/darkside/components/tabs.vue": () => import("./tabs-424b7b11.js"), "../layout/darkside/index.vue": () => import("./index-e45e22bf.js"), "../layout/decorate/index.vue": () => Promise.resolve().then(() => index$8), "../layout/default/components/aside/index.vue": () => import("./index-f8d2ae32.js"), "../layout/default/components/aside/menu-item.vue": () => import("./menu-item-0df8cf39.js"), "../layout/default/components/aside/side.vue": () => import("./side-06381b28.js"), "../layout/default/components/header/index.vue": () => import("./index-01dcde48.js"), "../layout/default/components/header/layout-setting.vue": () => import("./layout-setting-21c25abd.js"), "../layout/default/components/header/switch-lang.vue": () => import("./switch-lang-fb1ea1ef.js"), "../layout/default/components/header/user-info.vue": () => import("./user-info-d47cbba4.js"), "../layout/default/components/tabs.vue": () => import("./tabs-91bb80d1.js"), "../layout/default/index.vue": () => import("./index-06e3cec2.js"), "../layout/index.vue": () => Promise.resolve().then(() => index$9), "../layout/lightside/components/aside/index.vue": () => import("./index-2844710f.js"), "../layout/lightside/components/aside/menu-item.vue": () => import("./menu-item-17e3d7de.js"), "../layout/lightside/components/aside/side.vue": () => import("./side-3aa7af98.js"), "../layout/lightside/components/header/index.vue": () => import("./index-66d58e03.js"), "../layout/lightside/components/header/layout-setting.vue": () => import("./layout-setting-4bad2b56.js"), "../layout/lightside/components/header/switch-lang.vue": () => import("./switch-lang-8fb3b479.js"), "../layout/lightside/components/header/user-info.vue": () => import("./user-info-9de845cd.js"), "../layout/lightside/components/tabs.vue": () => import("./tabs-9bbe0989.js"), "../layout/lightside/index.vue": () => import("./index-9f5b86a7.js"), "../layout/profession/components/aside/index.vue": () => import("./index-72e5dc1e.js"), "../layout/profession/components/aside/menu-item.vue": () => import("./menu-item-6c1d416f.js"), "../layout/profession/components/aside/side.vue": () => import("./side-c0054608.js"), "../layout/profession/components/header/index.vue": () => import("./index-a24822d1.js"), "../layout/profession/components/header/layout-setting.vue": () => import("./layout-setting-d4542f4d.js"), "../layout/profession/components/header/switch-lang.vue": () => import("./switch-lang-6395ef74.js"), "../layout/profession/components/header/user-info.vue": () => import("./user-info-d5ff63d3.js"), "../layout/profession/components/tabs.vue": () => import("./tabs-7fa63aa8.js"), "../layout/profession/index.vue": () => import("./index-0686132c.js"), "../layout/routine/components/aside/index.vue": () => import("./index-56c1f74f.js"), "../layout/routine/components/aside/menu-item.vue": () => import("./menu-item-bb811c41.js"), "../layout/routine/components/aside/side.vue": () => import("./side-c7e08286.js"), "../layout/routine/components/header/index.vue": () => import("./index-fdeef4a3.js"), "../layout/routine/components/header/layout-setting.vue": () => import("./layout-setting-4754162f.js"), "../layout/routine/components/header/switch-lang.vue": () => import("./switch-lang-d09af0dd.js"), "../layout/routine/components/header/user-info.vue": () => import("./user-info-ca03eb3a.js"), "../layout/routine/components/tabs.vue": () => import("./tabs-d39d168b.js"), "../layout/routine/index.vue": () => import("./index-c4221658.js") })
};
function normalizeComponentKey$1(r) {
  return r.replace(/^@\//, "").replace(/^\/src\//, "").replace(/^\.\.\//, "").replace(/\\/g, "/");
}
function findCoreModuleLoader$1(r) {
  const s = coreVueModules$1;
  if (s[r])
    return s[r];
  const i = normalizeComponentKey$1(r), a = Object.keys(s).find((c) => normalizeComponentKey$1(c) === i || normalizeComponentKey$1(c).endsWith(`/${i}`));
  return a ? s[a] : void 0;
}
function resolveAsyncComponent$1(r) {
  return defineAsyncComponent(async () => {
    const s = findCoreModuleLoader$1(r);
    return s ? (await s()).default : (await loadCoreVueModule$1(r)).default;
  });
}
async function loadCoreVueModule$1(r) {
  const s = findCoreModuleLoader$1(r);
  if (s)
    return s();
  throw new Error(`Component not found: ${r}`);
}
const addonLoader = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  adminUrl,
  clearAddonStyleCache,
  coreVueModules: coreVueModules$1,
  getInstalledAddonKeys,
  inferAddonFromPath,
  initAddonManifests,
  loadAddonComponent,
  loadAddonLang,
  loadAddonLayout,
  loadAddonModule,
  loadAddonView,
  loadCoreVueModule: loadCoreVueModule$1,
  preloadAllAddonLangs,
  registerAddonManifest,
  resolveAsyncComponent: resolveAsyncComponent$1,
  resolveLangFile,
  resolveRouteAddon,
  resolveRouteView
}, Symbol.toStringTag, { value: "Module" })), STATIC_ROUTES = [
  {
    path: "/:pathMatch(.*)*",
    component: () => import("./404-4e4ba735.js")
  }
], NO_LOGIN_ROUTES = [
  "/404"
], ROOT_ROUTER = {
  path: "/",
  component: _sfc_main$5,
  name: Symbol()
}, ADMIN_ROUTE = {
  path: "/admin",
  name: "admin",
  children: [
    {
      path: "",
      name: "adminRoot",
      component: _sfc_main$5,
      children: []
    },
    {
      path: "login",
      meta: {
        type: 1,
        title: "用户登录"
      },
      component: () => import("./index-ff686aff.js")
    }
  ]
}, HOME_ROUTE = {
  path: "/home",
  name: "home",
  children: [
    {
      path: "",
      name: "homeRoot",
      component: _sfc_main$5
    },
    {
      path: "index",
      name: "homeIndex",
      meta: {
        type: 1,
        title: "站点管理"
      },
      component: () => import("./index-930b0678.js")
    }
  ]
}, SITE_ROUTE = {
  path: "/site",
  name: "site",
  children: [
    {
      path: "",
      name: "siteRoot",
      component: _sfc_main$5,
      children: []
    },
    {
      path: "wxoplatform/callback",
      name: "wxoplatform_callback",
      meta: {
        type: 1,
        title: "微信公众号平台授权"
      },
      component: () => import("./wxoplatform_callback-537ab4b0.js")
    },
    {
      path: "login",
      meta: {
        type: 1,
        title: "用户登录"
      },
      component: () => import("./index-ff686aff.js")
    }
  ]
}, DECORATE_ROUTER = {
  path: "/decorate",
  component: Decorate,
  name: "decorate",
  children: []
}, modules = /* @__PURE__ */ Object.assign({ "../app/views/app/authorize.vue": () => import("./authorize-3bad57d2.js"), "../app/views/app/index.vue": () => import("./index-f13acd4b.js"), "../app/views/app/marketing.vue": () => import("./marketing-c42b7740.js"), "../app/views/app/upgrade.vue": () => import("./upgrade-d46d756a.js"), "../app/views/auth/components/edit-menu.vue": () => import("./edit-menu-794d4c86.js"), "../app/views/auth/components/edit-role.vue": () => import("./edit-role-3423acbc.js"), "../app/views/auth/components/edit-user.vue": () => import("./edit-user-8bf8d6a2.js"), "../app/views/auth/components/select-menu-item.vue": () => import("./select-menu-item-65e666c1.js"), "../app/views/auth/components/user-log-detail.vue": () => import("./user-log-detail-12e3013e.js"), "../app/views/auth/log.vue": () => import("./log-47323a5a.js"), "../app/views/auth/menu.vue": () => import("./menu-e5b92bf3.js"), "../app/views/auth/role.vue": () => import("./role-55575784.js"), "../app/views/auth/site_menu.vue": () => import("./site_menu-c2abd0c7.js"), "../app/views/auth/user.vue": () => import("./user-03f743ef.js"), "../app/views/channel/aliapp/access.vue": () => import("./access-845067b1.js"), "../app/views/channel/aliapp/config.vue": () => import("./config-3ac1a4e4.js"), "../app/views/channel/aliapp/course.vue": () => import("./course-b4388707.js"), "../app/views/channel/app/access.vue": () => import("./access-a78e14ac.js"), "../app/views/channel/app/components/app-version-edit.vue": () => import("./app-version-edit-03f164a9.js"), "../app/views/channel/app/components/generate-sing-cert.vue": () => import("./generate-sing-cert-68da952b.js"), "../app/views/channel/app/config.vue": () => import("./config-9b5d310f.js"), "../app/views/channel/app/version.vue": () => import("./version-3659d92c.js"), "../app/views/channel/h5/config.vue": () => import("./config-12bd4951.js"), "../app/views/channel/pc/config.vue": () => import("./config-e441c6dc.js"), "../app/views/channel/weapp/access.vue": () => import("./access-416f7751.js"), "../app/views/channel/weapp/code.vue": () => import("./code-a8de72c3.js"), "../app/views/channel/weapp/components/modify-domain.vue": () => import("./modify-domain-560e499c.js"), "../app/views/channel/weapp/components/modify-privacy-agreement.vue": () => import("./modify-privacy-agreement-897d3a29.js"), "../app/views/channel/weapp/components/setting-list.vue": () => import("./setting-list-82ec434f.js"), "../app/views/channel/weapp/config.vue": () => import("./config-e6d20b86.js"), "../app/views/channel/weapp/course.vue": () => import("./course-b06b5a1c.js"), "../app/views/channel/weapp/template.vue": () => import("./template-10307c1c.js"), "../app/views/channel/wechat/access.vue": () => import("./access-ffb320b0.js"), "../app/views/channel/wechat/components/menu-form.vue": () => import("./menu-form-b0f09013.js"), "../app/views/channel/wechat/components/news-card.vue": () => import("./news-card-8b1471ef.js"), "../app/views/channel/wechat/components/reply-form.vue": () => import("./reply-form-01b9d16b.js"), "../app/views/channel/wechat/components/select-wechat-media.vue": () => import("./select-wechat-media-c659643d.js"), "../app/views/channel/wechat/components/upload-media.vue": () => import("./upload-media-539397f5.js"), "../app/views/channel/wechat/config.vue": () => import("./config-9215af23.js"), "../app/views/channel/wechat/course.vue": () => import("./course-1e552719.js"), "../app/views/channel/wechat/keyword_reply_edit.vue": () => import("./keyword_reply_edit-5bff8c84.js"), "../app/views/channel/wechat/menu.vue": () => import("./menu-5ad32413.js"), "../app/views/channel/wechat/reply.vue": () => import("./reply-8b2083c8.js"), "../app/views/channel/wechat/template.vue": () => import("./template-dd40015b.js"), "../app/views/dict/components/dict.vue": () => import("./dict-475a9a63.js"), "../app/views/dict/components/edit.vue": () => import("./edit-8a5eca51.js"), "../app/views/dict/list.vue": () => import("./list-34fcabd4.js"), "../app/views/diy/components/add-theme.vue": () => import("./add-theme-9e73b24a.js").then((r) => r.a), "../app/views/diy/components/edit-active-cube.vue": () => import("./edit-active-cube-a2f5e283.js").then((r) => r._), "../app/views/diy/components/edit-carousel-search.vue": () => import("./edit-carousel-search-4deeb582.js").then((r) => r._), "../app/views/diy/components/edit-float-btn.vue": () => import("./edit-float-btn-9fa69754.js").then((r) => r._), "../app/views/diy/components/edit-graphic-nav.vue": () => import("./edit-graphic-nav-8cc1a73c.js").then((r) => r._), "../app/views/diy/components/edit-horz-blank.vue": () => import("./edit-horz-blank-a757a7c0.js").then((r) => r._), "../app/views/diy/components/edit-horz-line.vue": () => import("./edit-horz-line-02e169d2.js").then((r) => r._), "../app/views/diy/components/edit-hot-area.vue": () => import("./edit-hot-area-8266dcdf.js").then((r) => r._), "../app/views/diy/components/edit-image-ads.vue": () => import("./edit-image-ads-04d57f1b.js").then((r) => r._), "../app/views/diy/components/edit-member-info.vue": () => import("./edit-member-info-9eca8d83.js").then((r) => r._), "../app/views/diy/components/edit-member-level.vue": () => import("./edit-member-level-db6676f3.js").then((r) => r._), "../app/views/diy/components/edit-notice.vue": () => import("./edit-notice-f81f9efc.js").then((r) => r._), "../app/views/diy/components/edit-page.vue": () => import("./edit-page-9c682989.js").then((r) => r._), "../app/views/diy/components/edit-picture-show.vue": () => import("./edit-picture-show-e3537134.js").then((r) => r._), "../app/views/diy/components/edit-rich-text.vue": () => import("./edit-rich-text-aacb9e29.js").then((r) => r._), "../app/views/diy/components/edit-rubik-cube.vue": () => import("./edit-rubik-cube-dce21357.js").then((r) => r._), "../app/views/diy/components/edit-text.vue": () => import("./edit-text-8265aef2.js").then((r) => r._), "../app/views/diy/components/edit-theme.vue": () => import("./edit-theme-1779de6c.js").then((r) => r.a), "../app/views/diy/components/tabbar-select-popup.vue": () => import("./tabbar-select-popup-a7f96dea.js").then((r) => r._), "../app/views/diy/components/theme-list.vue": () => import("./theme-list-860c4dc3.js").then((r) => r._), "../app/views/diy/edit.vue": () => import("./edit-affa8112.js"), "../app/views/diy/index.vue": () => import("./index-8c62bc52.js"), "../app/views/diy/list.vue": () => import("./list-744d9230.js"), "../app/views/diy/member.vue": () => import("./member-1a2808ee.js"), "../app/views/diy/route.vue": () => import("./route-d0a00106.js"), "../app/views/diy/tabbar.vue": () => import("./tabbar-89757e39.js"), "../app/views/diy/tabbar_edit.vue": () => import("./tabbar_edit-80109d53.js"), "../app/views/diy/theme_style.vue": () => import("./theme_style-f86661eb.js"), "../app/views/diy_form/components/detail-form-image.vue": () => import("./detail-form-image-d4730757.js").then((r) => r._), "../app/views/diy_form/components/detail-form-render.vue": () => import("./detail-form-render-645a4e04.js").then((r) => r._), "../app/views/diy_form/components/edit-form-address.vue": () => import("./edit-form-address-a6712200.js").then((r) => r._), "../app/views/diy_form/components/edit-form-checkbox.vue": () => import("./edit-form-checkbox-ae613f7f.js").then((r) => r._), "../app/views/diy_form/components/edit-form-date-scope.vue": () => import("./edit-form-date-scope-7e389d36.js").then((r) => r._), "../app/views/diy_form/components/edit-form-date.vue": () => import("./edit-form-date-6e1993ea.js").then((r) => r._), "../app/views/diy_form/components/edit-form-email.vue": () => import("./edit-form-email-95bd77bb.js").then((r) => r._), "../app/views/diy_form/components/edit-form-file.vue": () => import("./edit-form-file-fd88fd6b.js").then((r) => r._), "../app/views/diy_form/components/edit-form-identity.vue": () => import("./edit-form-identity-0a63fb2d.js").then((r) => r._), "../app/views/diy_form/components/edit-form-image.vue": () => import("./edit-form-image-84dc6030.js").then((r) => r._), "../app/views/diy_form/components/edit-form-input.vue": () => import("./edit-form-input-ae1a2c01.js").then((r) => r._), "../app/views/diy_form/components/edit-form-location.vue": () => import("./edit-form-location-4e81ba5b.js").then((r) => r._), "../app/views/diy_form/components/edit-form-mobile.vue": () => import("./edit-form-mobile-89d88b72.js").then((r) => r._), "../app/views/diy_form/components/edit-form-number.vue": () => import("./edit-form-number-191d6572.js").then((r) => r._), "../app/views/diy_form/components/edit-form-radio.vue": () => import("./edit-form-radio-7c07bfa1.js").then((r) => r._), "../app/views/diy_form/components/edit-form-submit.vue": () => import("./edit-form-submit-0ce2311c.js").then((r) => r._), "../app/views/diy_form/components/edit-form-table.vue": () => import("./edit-form-table-564b27a3.js").then((r) => r._), "../app/views/diy_form/components/edit-form-textarea.vue": () => import("./edit-form-textarea-841ab073.js").then((r) => r._), "../app/views/diy_form/components/edit-form-time-scope.vue": () => import("./edit-form-time-scope-a8000689.js").then((r) => r._), "../app/views/diy_form/components/edit-form-time.vue": () => import("./edit-form-time-7ba0db3b.js").then((r) => r._), "../app/views/diy_form/components/edit-form-video.vue": () => import("./edit-form-video-204956d2.js").then((r) => r._), "../app/views/diy_form/components/edit-form-wechat-name.vue": () => import("./edit-form-wechat-name-12b45dd3.js").then((r) => r._), "../app/views/diy_form/components/form-select-content.vue": () => import("./form-select-content-0766ab22.js").then((r) => r._), "../app/views/diy_form/components/form-submit-popup.vue": () => import("./form-submit-popup-f541ad3e.js").then((r) => r._), "../app/views/diy_form/components/form-write-popup.vue": () => import("./form-write-popup-b297ec0a.js").then((r) => r._), "../app/views/diy_form/edit.vue": () => import("./edit-59fb64d1.js"), "../app/views/diy_form/list.vue": () => import("./list-228d9334.js"), "../app/views/diy_form/records.vue": () => import("./records-c7608089.js"), "../app/views/error/404.vue": () => import("./404-4e4ba735.js"), "../app/views/finance/account.vue": () => import("./account-4d0e4c15.js"), "../app/views/finance/cash_out.vue": () => import("./cash_out-22953d14.js"), "../app/views/finance/components/refund-detail.vue": () => import("./refund-detail-0604d455.js"), "../app/views/finance/offlinepay.vue": () => import("./offlinepay-5c6b31c5.js"), "../app/views/finance/pay_detail.vue": () => import("./pay_detail-f9a28352.js"), "../app/views/finance/pay_refund.vue": () => import("./pay_refund-0f9469e5.js"), "../app/views/finance/refund_detail.vue": () => import("./refund_detail-786ffd4c.js"), "../app/views/home/edit_personal.vue": () => import("./edit_personal-ee81c149.js"), "../app/views/home/index.vue": () => import("./index-930b0678.js"), "../app/views/home/personal.vue": () => import("./personal-b321f22a.js"), "../app/views/index/app_manage.vue": () => import("./app_manage-4ca8185f.js"), "../app/views/index/index.vue": () => import("./index-cf52fab7.js"), "../app/views/index/preview.vue": () => import("./preview-bcb7cc9d.js"), "../app/views/index/store.vue": () => import("./store-1830fc2a.js"), "../app/views/index/tools.vue": () => import("./tools-11da0110.js"), "../app/views/index/wxoplatform_callback.vue": () => import("./wxoplatform_callback-537ab4b0.js"), "../app/views/login/index.vue": () => import("./index-ff686aff.js"), "../app/views/marketing/components/sign-continue.vue": () => import("./sign-continue-d9b1720a.js"), "../app/views/marketing/components/sign-day.vue": () => import("./sign-day-0171196e.js"), "../app/views/marketing/components/verify-detail.vue": () => import("./verify-detail-432c96e9.js"), "../app/views/marketing/sign_config.vue": () => import("./sign_config-68070ca6.js"), "../app/views/marketing/sign_list.vue": () => import("./sign_list-039d028a.js"), "../app/views/marketing/verifier.vue": () => import("./verifier-1715adfc.js"), "../app/views/marketing/verify.vue": () => import("./verify-aff02a58.js"), "../app/views/marketing/verify_detail.vue": () => import("./verify_detail-3a770cfc.js"), "../app/views/marketing/verify_index.vue": () => import("./verify_index-03d21b97.js"), "../app/views/member/balance.vue": () => import("./balance-ed3465db.js"), "../app/views/member/commission.vue": () => import("./commission-012eedca.js"), "../app/views/member/components/add-member.vue": () => import("./add-member-df7c63bf.js"), "../app/views/member/components/benefits-discount.vue": () => import("./benefits-discount-92bf3246.js"), "../app/views/member/components/detail-member.vue": () => import("./detail-member-f2c6c091.js"), "../app/views/member/components/edit-label.vue": () => import("./edit-label-3cc96831.js"), "../app/views/member/components/edit-member.vue": () => import("./edit-member-d8a4faaf.js"), "../app/views/member/components/gift-balance.vue": () => import("./gift-balance-5578d7bc.js"), "../app/views/member/components/gift-point.vue": () => import("./gift-point-61d39e79.js"), "../app/views/member/components/growth-rule-register.vue": () => import("./growth-rule-register-578dafc0.js"), "../app/views/member/components/member-balance-edit.vue": () => import("./member-balance-edit-460330e0.js"), "../app/views/member/components/member-balance-info.vue": () => import("./member-balance-info-a3ae24e5.js"), "../app/views/member/components/member-benefits.vue": () => import("./member-benefits-b8908d83.js"), "../app/views/member/components/member-commission-info.vue": () => import("./member-commission-info-e1ffa4ff.js"), "../app/views/member/components/member-gift.vue": () => import("./member-gift-1c92533c.js"), "../app/views/member/components/member-money-info.vue": () => import("./member-money-info-f20fba50.js"), "../app/views/member/components/member-point-edit.vue": () => import("./member-point-edit-c34ad1ec.js"), "../app/views/member/components/member-point-info.vue": () => import("./member-point-info-66700d34.js"), "../app/views/member/components/point-rule-register.vue": () => import("./point-rule-register-cb4dec30.js"), "../app/views/member/growth.vue": () => import("./growth-3e4dd89d.js"), "../app/views/member/label.vue": () => import("./label-bbad8d26.js"), "../app/views/member/level.vue": () => import("./level-e8ce551c.js"), "../app/views/member/level_edit.vue": () => import("./level_edit-d1a34b06.js"), "../app/views/member/member.vue": () => import("./member-0cd0ba51.js"), "../app/views/member/member_detail.vue": () => import("./member_detail-ce94ef50.js"), "../app/views/member/point.vue": () => import("./point-a6ee4f1c.js"), "../app/views/poster/components/edit-draw.vue": () => import("./edit-draw-bec882c7.js").then((r) => r._), "../app/views/poster/components/edit-friendspay-message.vue": () => import("./edit-friendspay-message-319e8a86.js").then((r) => r._), "../app/views/poster/components/edit-friendspay-money.vue": () => import("./edit-friendspay-money-751e0db8.js").then((r) => r._), "../app/views/poster/components/edit-headimg.vue": () => import("./edit-headimg-c5098257.js").then((r) => r._), "../app/views/poster/components/edit-image.vue": () => import("./edit-image-321353ad.js").then((r) => r._), "../app/views/poster/components/edit-nickname.vue": () => import("./edit-nickname-86bfb3c7.js").then((r) => r._), "../app/views/poster/components/edit-page.vue": () => import("./edit-page-6a65d5ec.js").then((r) => r._), "../app/views/poster/components/edit-qrcode.vue": () => import("./edit-qrcode-94dd37c8.js").then((r) => r._), "../app/views/poster/components/edit-text.vue": () => import("./edit-text-15e56352.js").then((r) => r._), "../app/views/poster/components/preview-draw.vue": () => import("./preview-draw-c5c041ae.js").then((r) => r._), "../app/views/poster/components/preview-friendspay-message.vue": () => import("./preview-friendspay-message-fc807b28.js").then((r) => r._), "../app/views/poster/components/preview-friendspay-money.vue": () => import("./preview-friendspay-money-daa89af1.js").then((r) => r._), "../app/views/poster/components/preview-headimg.vue": () => import("./preview-headimg-6e2fcfdd.js").then((r) => r._), "../app/views/poster/components/preview-image.vue": () => import("./preview-image-9ee49fb0.js").then((r) => r._), "../app/views/poster/components/preview-nickname.vue": () => import("./preview-nickname-03d98974.js").then((r) => r._), "../app/views/poster/components/preview-qrcode.vue": () => import("./preview-qrcode-26046ddb.js").then((r) => r._), "../app/views/poster/components/preview-text.vue": () => import("./preview-text-28da4f30.js").then((r) => r._), "../app/views/poster/edit.vue": () => import("./edit-c46db85d.js"), "../app/views/poster/list.vue": () => import("./list-36759fa1.js"), "../app/views/printer/edit.vue": () => import("./edit-9bf68dcd.js"), "../app/views/printer/list.vue": () => import("./list-cbe25f9a.js"), "../app/views/printer/template_edit.vue": () => import("./template_edit-d89a6d60.js"), "../app/views/printer/template_list.vue": () => import("./template_list-a13e4a04.js"), "../app/views/setting/adminlogin.vue": () => import("./adminlogin-93b0b8b3.js"), "../app/views/setting/agreement.vue": () => import("./agreement-e5a0f259.js"), "../app/views/setting/agreement_edit.vue": () => import("./agreement_edit-63cee4ce.js"), "../app/views/setting/cash_out.vue": () => import("./cash_out-62f9ec77.js"), "../app/views/setting/components/cron-info.vue": () => import("./cron-info-3a5c0d0c.js"), "../app/views/setting/components/notice-records-info.vue": () => import("./notice-records-info-53680879.js"), "../app/views/setting/components/notice-sms.vue": () => import("./notice-sms-c58fd875.js"), "../app/views/setting/components/notice-weapp.vue": () => import("./notice-weapp-9fbd5de1.js"), "../app/views/setting/components/notice-wechat.vue": () => import("./notice-wechat-95453192.js"), "../app/views/setting/components/pay-alipay.vue": () => import("./pay-alipay-901b1b51.js"), "../app/views/setting/components/pay-friendspay.vue": () => import("./pay-friendspay-9f3dca1a.js"), "../app/views/setting/components/pay-offlinepay.vue": () => import("./pay-offlinepay-63c4434a.js"), "../app/views/setting/components/pay-wechatpay.vue": () => import("./pay-wechatpay-b192793b.js"), "../app/views/setting/components/sms-ali.vue": () => import("./sms-ali-5a2c4238.js"), "../app/views/setting/components/sms-niu.vue": () => import("./sms-niu-575f4875.js"), "../app/views/setting/components/sms-records-info.vue": () => import("./sms-records-info-108199ee.js"), "../app/views/setting/components/sms-tencent.vue": () => import("./sms-tencent-68b37416.js"), "../app/views/setting/components/sms_niu_login.vue": () => import("./sms_niu_login-198bc6e5.js"), "../app/views/setting/components/sms_recharge.vue": () => import("./sms_recharge-f1336354.js"), "../app/views/setting/components/sms_recharge_record.vue": () => import("./sms_recharge_record-754d6e34.js"), "../app/views/setting/components/sms_send.vue": () => import("./sms_send-c8da393c.js"), "../app/views/setting/components/sms_signature.vue": () => import("./sms_signature-80440559.js"), "../app/views/setting/components/sms_template.vue": () => import("./sms_template-5a097be0.js"), "../app/views/setting/components/storage-ali.vue": () => import("./storage-ali-c8d19957.js"), "../app/views/setting/components/storage-local.vue": () => import("./storage-local-82327ea8.js"), "../app/views/setting/components/storage-qiniu.vue": () => import("./storage-qiniu-e4f6c661.js"), "../app/views/setting/components/storage-tencent.vue": () => import("./storage-tencent-df0e5500.js"), "../app/views/setting/copyright.vue": () => import("./copyright-a923100b.js"), "../app/views/setting/developer_token.vue": () => import("./developer_token-8fe3097a.js"), "../app/views/setting/export.vue": () => import("./export-b9a42e44.js"), "../app/views/setting/growth_rule.vue": () => import("./growth_rule-6d03f668.js"), "../app/views/setting/layout.vue": () => import("./layout-c6e55220.js"), "../app/views/setting/login.vue": () => import("./login-cd8aa48f.js"), "../app/views/setting/map.vue": () => import("./map-c62c88a4.js"), "../app/views/setting/member.vue": () => import("./member-38b51e0d.js"), "../app/views/setting/notice.vue": () => import("./notice-7e812c0e.js"), "../app/views/setting/notice_records.vue": () => import("./notice_records-ceca70f4.js"), "../app/views/setting/oplatform.vue": () => import("./oplatform-35bc8b90.js"), "../app/views/setting/pay.vue": () => import("./pay-17cd51a9.js"), "../app/views/setting/point_rule.vue": () => import("./point_rule-3f0472ee.js"), "../app/views/setting/sms.vue": () => import("./sms-bec4cebd.js"), "../app/views/setting/sms_niu.vue": () => import("./sms_niu-9b6f4546.js"), "../app/views/setting/sms_niu_pay_result.vue": () => import("./sms_niu_pay_result-05b06747.js"), "../app/views/setting/sms_records.vue": () => import("./sms_records-2be38c45.js"), "../app/views/setting/storage.vue": () => import("./storage-8a7fd4b4.js"), "../app/views/setting/system.vue": () => import("./system-31c85e6d.js"), "../app/views/setting/transfer.vue": () => import("./transfer-faa54e2b.js"), "../app/views/setting/transfer_scene.vue": () => import("./transfer_scene-6a29653d.js"), "../app/views/setting/weapp.vue": () => import("./weapp-da46ba45.js"), "../app/views/site/components/create-site-limit.vue": () => import("./create-site-limit-971ef285.js"), "../app/views/site/components/edit-site.vue": () => import("./edit-site-3f4854b1.js"), "../app/views/site/components/user-edit.vue": () => import("./user-edit-42a8da54.js"), "../app/views/site/components/user-info.vue": () => import("./user-info-6ac9a5e9.js"), "../app/views/site/group.vue": () => import("./group-e30ffd07.js"), "../app/views/site/group_edit.vue": () => import("./group_edit-1c01d77e.js"), "../app/views/site/info.vue": () => import("./info-cd2d51eb.js"), "../app/views/site/list.vue": () => import("./list-e27197ba.js"), "../app/views/site/manage.vue": () => import("./manage-1878cab0.js"), "../app/views/site/user.vue": () => import("./user-d15d2f89.js"), "../app/views/site/user_info.vue": () => import("./user_info-7e77b80c.js"), "../app/views/tools/addon/edit.vue": () => import("./edit-7f451eff.js"), "../app/views/tools/addon/index.vue": () => import("./index-009fd0af.js"), "../app/views/tools/addon/list.vue": () => import("./list-9bad95b9.js"), "../app/views/tools/attachment.vue": () => import("./attachment-5c98dcd9.js"), "../app/views/tools/backup_records.vue": () => import("./backup_records-40ff74da.js"), "../app/views/tools/cloud_compile.vue": () => import("./cloud_compile-b5d55351.js"), "../app/views/tools/code/components/add-table.vue": () => import("./add-table-a0dff495.js"), "../app/views/tools/code/components/edit-associated.vue": () => import("./edit-associated-2087c0a2.js"), "../app/views/tools/code/components/edit-verify.vue": () => import("./edit-verify-f4a59ea0.js"), "../app/views/tools/code/components/edit-view-type.vue": () => import("./edit-view-type-02f64ec8.js"), "../app/views/tools/code/edit.vue": () => import("./edit-c60a3242.js"), "../app/views/tools/code/index.vue": () => import("./index-9888ac68.js"), "../app/views/tools/code/list.vue": () => import("./list-f3ae67f8.js"), "../app/views/tools/detection.vue": () => import("./detection-fdf8dadd.js"), "../app/views/tools/schedule.vue": () => import("./schedule-c70e24d3.js"), "../app/views/tools/schedule_log.vue": () => import("./schedule_log-0ab2a5f4.js"), "../app/views/tools/updatecache.vue": () => import("./updatecache-bc6a0cd2.js"), "../app/views/tools/upgrade_records.vue": () => import("./upgrade_records-2e64f7d6.js"), "../app/views/wxoplatform/setting.vue": () => import("./setting-9270a209.js"), "../app/views/wxoplatform/weapp_version.vue": () => import("./weapp_version-4d260ac8.js") }), addonModules = /* @__PURE__ */ Object.assign({ "../addon/home_service/views/card/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-7ac972e3.js"), "../addon/home_service/views/card/components/goods-select-popup.vue": () => import("./goods-select-popup-1bbd42df.js"), "../addon/home_service/views/card/edit.vue": () => import("./edit-fcc89834.js"), "../addon/home_service/views/card/list.vue": () => import("./list-788e9d8a.js"), "../addon/home_service/views/diy/components/edit-homeService-badge-nav.vue": () => import("./edit-homeService-badge-nav-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-carousel-search.vue": () => import("./edit-homeService-carousel-search-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-many-goods-list.vue": () => import("./edit-homeService-many-goods-list-89d17ae1.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-member-panel.vue": () => import("./edit-homeService-member-panel-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-order-info.vue": () => import("./edit-homeService-order-info-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-pintuan.vue": () => import("./edit-homeService-pintuan-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-promo-banner.vue": () => import("./edit-homeService-promo-banner-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-rubik-cube.vue": () => import("./edit-homeService-rubik-cube-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-seckill.vue": () => import("./edit-homeService-seckill-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-banner.vue": () => import("./edit-homeServicemember-banner-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-card.vue": () => import("./edit-homeServicemember-card-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-cardList.vue": () => import("./edit-homeServicemember-cardList-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-guarantee.vue": () => import("./edit-homeServicemember-guarantee-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-info.vue": () => import("./edit-homeServicemember-info-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-lowCost.vue": () => import("./edit-homeServicemember-lowCost-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-panicBuying.vue": () => import("./edit-homeServicemember-panicBuying-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-settle.vue": () => import("./edit-homeServicemember-settle-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-subguarantee.vue": () => import("./edit-homeServicemember-subguarantee-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-technician-list-recommed.vue": () => import("./edit-homeServicemember-technician-list-recommed-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-technician-list.vue": () => import("./edit-homeServicemember-technician-list-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/link-select-card.vue": () => import("./link-select-card-44d3e532.js").then((r) => r._), "../addon/home_service/views/diy/components/link-select-category.vue": () => import("./link-select-category-f868d043.js").then((r) => r._), "../addon/home_service/views/diy/components/link-select-goods.vue": () => import("./link-select-goods-a56ef886.js").then((r) => r._), "../addon/home_service/views/feedback/list.vue": () => import("./list-2c2b8751.js"), "../addon/home_service/views/finance/components/BankTransferDialog.vue": () => import("./BankTransferDialog-51ef43c6.js"), "../addon/home_service/views/finance/invoice.vue": () => import("./invoice-655f2c08.js"), "../addon/home_service/views/finance/store_detail.vue": () => import("./store_detail-655f2c08.js"), "../addon/home_service/views/finance/store_finance.vue": () => import("./store_finance-655f2c08.js"), "../addon/home_service/views/finance/technician_detail.vue": () => import("./technician_detail-655f2c08.js"), "../addon/home_service/views/finance/technician_finance.vue": () => import("./technician_finance-655f2c08.js"), "../addon/home_service/views/finance/withdrawal_review.vue": () => import("./withdrawal_review-655f2c08.js"), "../addon/home_service/views/goods/category.vue": () => import("./category-655f2c08.js"), "../addon/home_service/views/goods/category_config.vue": () => import("./category_config-4ceed3eb.js"), "../addon/home_service/views/goods/city.vue": () => import("./city-655f2c08.js"), "../addon/home_service/views/goods/components/card-select-popup.vue": () => import("./card-select-popup-c65cbf4a.js"), "../addon/home_service/views/goods/components/category-edit.vue": () => import("./category-edit-655f2c08.js"), "../addon/home_service/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-6a0ca7ec.js"), "../addon/home_service/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-3e1fd6d1.js"), "../addon/home_service/views/goods/components/guarantee-edit.vue": () => import("./guarantee-edit-655f2c08.js"), "../addon/home_service/views/goods/components/special-edit.vue": () => import("./special-edit-655f2c08.js"), "../addon/home_service/views/goods/edit.vue": () => import("./edit-9206e2a3.js"), "../addon/home_service/views/goods/guarantee.vue": () => import("./guarantee-655f2c08.js"), "../addon/home_service/views/goods/list.vue": () => import("./list-9439af69.js"), "../addon/home_service/views/goods/special.vue": () => import("./special-655f2c08.js"), "../addon/home_service/views/help/category.vue": () => import("./category-7ac972e3.js"), "../addon/home_service/views/help/components/edit-category.vue": () => import("./edit-category-655f2c08.js"), "../addon/home_service/views/help/edit.vue": () => import("./edit-688c98a8.js"), "../addon/home_service/views/help/list.vue": () => import("./list-1ad78c96.js"), "../addon/home_service/views/index.vue": () => import("./index-fad42df8.js"), "../addon/home_service/views/marketing/coupon/add.vue": () => import("./add-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/coupon-collection.vue": () => import("./coupon-collection-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/coupon-select-content.vue": () => import("./coupon-select-content-5f26f851.js"), "../addon/home_service/views/marketing/coupon/components/coupon-send-popop.vue": () => import("./coupon-send-popop-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/coupon-send-records.vue": () => import("./coupon-send-records-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/select-member.vue": () => import("./select-member-d4d11c63.js"), "../addon/home_service/views/marketing/coupon/edit.vue": () => import("./edit-655f2c08.js"), "../addon/home_service/views/marketing/coupon/list.vue": () => import("./list-6a0ca7ec.js"), "../addon/home_service/views/marketing/giftcard/list.vue": () => import("./list-655f2c08.js"), "../addon/home_service/views/marketing/insurance/config.vue": () => import("./config-655f2c08.js"), "../addon/home_service/views/marketing/lottery/list.vue": () => import("./list-8c10629e.js"), "../addon/home_service/views/marketing/pintuan/list.vue": () => import("./list-24ca72c5.js"), "../addon/home_service/views/marketing/seckill/list.vue": () => import("./list-7ac972e3.js"), "../addon/home_service/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-655f2c08.js"), "../addon/home_service/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-655f2c08.js"), "../addon/home_service/views/order/components/add-address.vue": () => import("./add-address-75f8826a.js"), "../addon/home_service/views/order/components/address-list.vue": () => import("./address-list-655f2c08.js"), "../addon/home_service/views/order/components/coupon-list.vue": () => import("./coupon-list-655f2c08.js"), "../addon/home_service/views/order/components/friend-pay.vue": () => import("./friend-pay-655f2c08.js"), "../addon/home_service/views/order/components/goods-limit.vue": () => import("./goods-limit-655f2c08.js"), "../addon/home_service/views/order/components/manjian-info.vue": () => import("./manjian-info-655f2c08.js"), "../addon/home_service/views/order/components/order-export-select.vue": () => import("./order-export-select-6a0ca7ec.js"), "../addon/home_service/views/order/components/pay.vue": () => import("./pay-72511c27.js"), "../addon/home_service/views/order/components/returnvisit.vue": () => import("./returnvisit-3c6c364f.js"), "../addon/home_service/views/order/components/select-goods.vue": () => import("./select-goods-655f2c08.js"), "../addon/home_service/views/order/components/select-member.vue": () => import("./select-member-655f2c08.js"), "../addon/home_service/views/order/components/select-orderlabel.vue": () => import("./select-orderlabel-a6e0cd2e.js"), "../addon/home_service/views/order/components/select-technician.vue": () => import("./select-technician-655f2c08.js"), "../addon/home_service/views/order/components/select-time.vue": () => import("./select-time-7d67a838.js"), "../addon/home_service/views/order/config.vue": () => import("./config-939b5be1.js"), "../addon/home_service/views/order/easy_select.vue": () => import("./easy_select-f527f147.js"), "../addon/home_service/views/order/easy_select_detail.vue": () => import("./easy_select_detail-bf896c17.js"), "../addon/home_service/views/order/evaluate.vue": () => import("./evaluate-c47b9a4e.js"), "../addon/home_service/views/order/evaluate_config.vue": () => import("./evaluate_config-0de93ee5.js"), "../addon/home_service/views/order/intent_config.vue": () => import("./intent_config-6a665843.js"), "../addon/home_service/views/order/lesson_order.vue": () => import("./lesson_order-655f2c08.js"), "../addon/home_service/views/order/lesson_order_confirm.vue": () => import("./lesson_order_confirm-655f2c08.js"), "../addon/home_service/views/order/order.vue": () => import("./order-a0b99560.js"), "../addon/home_service/views/order/order_detail.vue": () => import("./order_detail-1b0fb813.js"), "../addon/home_service/views/order/protection_settings.vue": () => import("./protection_settings-dc8a9a13.js"), "../addon/home_service/views/order/return_visit.vue": () => import("./return_visit-bb62ed87.js"), "../addon/home_service/views/order/tags.vue": () => import("./tags-08b37779.js"), "../addon/home_service/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/edit-goods-market-price.vue": () => import("./edit-goods-market-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/edit-goods-price.vue": () => import("./edit-goods-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-market-price.vue": () => import("./preview-goods-market-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-price.vue": () => import("./preview-goods-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/refund/refund.vue": () => import("./refund-6f07f6c3.js"), "../addon/home_service/views/report/customer_report.vue": () => import("./customer_report-f391b5b2.js"), "../addon/home_service/views/report/financial_report.vue": () => import("./financial_report-ee560e2c.js"), "../addon/home_service/views/report/member_report.vue": () => import("./member_report-8dde1d24.js"), "../addon/home_service/views/report/store_report.vue": () => import("./store_report-98868e02.js"), "../addon/home_service/views/report/technician_report.vue": () => import("./technician_report-e89f0b2c.js"), "../addon/home_service/views/store/add.vue": () => import("./add-38fd065b.js"), "../addon/home_service/views/store/detail.vue": () => import("./detail-48709548.js"), "../addon/home_service/views/store/edit.vue": () => import("./edit-73419a33.js"), "../addon/home_service/views/store/examine.vue": () => import("./examine-6a0ca7ec.js"), "../addon/home_service/views/store/examine_edit.vue": () => import("./examine_edit-d206163d.js"), "../addon/home_service/views/store/list.vue": () => import("./list-b0ffb798.js"), "../addon/home_service/views/store/technician.vue": () => import("./technician-655f2c08.js"), "../addon/home_service/views/technician/cityfare.vue": () => import("./cityfare-655f2c08.js"), "../addon/home_service/views/technician/cityfare_config.vue": () => import("./cityfare_config-7b2299d7.js"), "../addon/home_service/views/technician/components/dynamicCollapseForm/dynamicCollapseForm.vue": () => import("./dynamicCollapseForm-f043770f.js"), "../addon/home_service/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-cbb9c4b4.js"), "../addon/home_service/views/technician/detail.vue": () => import("./detail-c71eb4b1.js"), "../addon/home_service/views/technician/edit.vue": () => import("./edit-e4bc2b8b.js"), "../addon/home_service/views/technician/examine.vue": () => import("./examine-655f2c08.js"), "../addon/home_service/views/technician/examine_edit.vue": () => import("./examine_edit-04ab6b6c.js"), "../addon/home_service/views/technician/level.vue": () => import("./level-655f2c08.js"), "../addon/home_service/views/technician/level_edit.vue": () => import("./level_edit-c63db693.js"), "../addon/home_service/views/technician/list.vue": () => import("./list-0d1d7738.js"), "../addon/o2o/views/config/reserve.vue": () => import("./reserve-655f2c08.js"), "../addon/o2o/views/diy/components/edit-o2o-goods-list.vue": () => import("./edit-o2o-goods-list-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-member-info.vue": () => import("./edit-o2o-member-info-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-order-info.vue": () => import("./edit-o2o-order-info-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-search.vue": () => import("./edit-o2o-search-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-technician.vue": () => import("./edit-o2o-technician-9ffb527f.js").then((r) => r._), "../addon/o2o/views/goods/category.vue": () => import("./category-6a0ca7ec.js"), "../addon/o2o/views/goods/components/category-edit.vue": () => import("./category-edit-6a0ca7ec.js"), "../addon/o2o/views/goods/components/category-select-content.vue": () => import("./category-select-content-655f2c08.js"), "../addon/o2o/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-655f2c08.js"), "../addon/o2o/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-9565f8b8.js"), "../addon/o2o/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-76bd5d37.js"), "../addon/o2o/views/goods/edit.vue": () => import("./edit-e36f92d2.js"), "../addon/o2o/views/goods/list.vue": () => import("./list-3f1aed28.js"), "../addon/o2o/views/index.vue": () => import("./index-3a390ba4.js"), "../addon/o2o/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-6a0ca7ec.js"), "../addon/o2o/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-6a0ca7ec.js"), "../addon/o2o/views/order/components/order-export-select.vue": () => import("./order-export-select-655f2c08.js"), "../addon/o2o/views/order/config.vue": () => import("./config-6a0ca7ec.js"), "../addon/o2o/views/order/order.vue": () => import("./order-b4d7a9f3.js"), "../addon/o2o/views/order/order_detail.vue": () => import("./order_detail-56cc545e.js"), "../addon/o2o/views/order/reserve.vue": () => import("./reserve-81019b32.js"), "../addon/o2o/views/poster/components/edit-o2o-goods-image.vue": () => import("./edit-o2o-goods-image-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/edit-o2o-goods-name.vue": () => import("./edit-o2o-goods-name-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/edit-o2o-goods-price.vue": () => import("./edit-o2o-goods-price-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/preview-o2o-goods-image.vue": () => import("./preview-o2o-goods-image-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/preview-o2o-goods-name.vue": () => import("./preview-o2o-goods-name-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/preview-o2o-goods-price.vue": () => import("./preview-o2o-goods-price-9ffb527f.js").then((r) => r._), "../addon/o2o/views/refund/detail.vue": () => import("./detail-655f2c08.js"), "../addon/o2o/views/refund/refund.vue": () => import("./refund-655f2c08.js"), "../addon/o2o/views/site_index.vue": () => import("./site_index-655f2c08.js"), "../addon/o2o/views/technician/components/edit-position.vue": () => import("./edit-position-655f2c08.js"), "../addon/o2o/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-c795393f.js"), "../addon/o2o/views/technician/edit.vue": () => import("./edit-65974020.js"), "../addon/o2o/views/technician/list.vue": () => import("./list-16d80079.js"), "../addon/o2o/views/technician/position.vue": () => import("./position-655f2c08.js"), "../addon/recharge/views/order/components/recharge-detail.vue": () => import("./recharge-detail-655f2c08.js"), "../addon/recharge/views/order/detail.vue": () => import("./detail-7ac972e3.js"), "../addon/recharge/views/order/list.vue": () => import("./list-122e19c0.js"), "../addon/recharge/views/order/refund.vue": () => import("./refund-6a0ca7ec.js"), "../addon/recharge/views/package/components/detail-growth.vue": () => import("./detail-growth-5dd9e56e.js"), "../addon/recharge/views/package/components/detail-points.vue": () => import("./detail-points-61b4bd78.js"), "../addon/recharge/views/package/components/gift-growth.vue": () => import("./gift-growth-df22ac84.js"), "../addon/recharge/views/package/components/gift-points.vue": () => import("./gift-points-e3c8541c.js"), "../addon/recharge/views/package/components/package-gift.vue": () => import("./package-gift-655f2c08.js"), "../addon/recharge/views/package/config.vue": () => import("./config-189db545.js"), "../addon/recharge/views/package/detail.vue": () => import("./detail-6a0ca7ec.js"), "../addon/recharge/views/package/edit.vue": () => import("./edit-afba516b.js"), "../addon/recharge/views/package/list.vue": () => import("./list-7da0b282.js"), "../addon/tk_business/views/agent/agent.vue": () => import("./agent-8c954e5e.js"), "../addon/tk_business/views/agent/components/agent-edit.vue": () => import("./agent-edit-655f2c08.js"), "../addon/tk_business/views/agentlevel/agentlevel.vue": () => import("./agentlevel-8e272ded.js"), "../addon/tk_business/views/agentlevel/components/agentlevel-edit.vue": () => import("./agentlevel-edit-655f2c08.js"), "../addon/tk_business/views/components/sku.vue": () => import("./sku-7f9493d5.js"), "../addon/tk_business/views/config/index.vue": () => import("./index-655f2c08.js"), "../addon/tk_business/views/order/order.vue": () => import("./order-5be45570.js"), "../addon/tk_business/views/order/order_edit.vue": () => import("./order_edit-655f2c08.js"), "../addon/tk_business/views/package/components/package-edit.vue": () => import("./package-edit-655f2c08.js"), "../addon/tk_business/views/package/package.vue": () => import("./package-e1a47a34.js"), "../addon/tk_business/views/package/package_edit.vue": () => import("./package_edit-655f2c08.js"), "../addon/tk_business/views/packageagent/components/packageagent-edit.vue": () => import("./packageagent-edit-655f2c08.js"), "../addon/tk_business/views/packageagent/packageagent.vue": () => import("./packageagent-74fa0795.js"), "../addon/tk_business/views/platform/components/dianda.vue": () => import("./dianda-655f2c08.js"), "../addon/tk_business/views/platform/components/eweishop.vue": () => import("./eweishop-655f2c08.js"), "../addon/tk_business/views/platform/components/qdy.vue": () => import("./qdy-655f2c08.js"), "../addon/tk_business/views/platform/platform.vue": () => import("./platform-655f2c08.js"), "../addon/tk_business/views/project/project.vue": () => import("./project-b14cfb8d.js"), "../addon/tk_business/views/project/project_edit.vue": () => import("./project_edit-df967a0c.js"), "../addon/tk_business/views/projectcat/components/projectcat-edit.vue": () => import("./projectcat-edit-655f2c08.js"), "../addon/tk_business/views/projectcat/projectcat.vue": () => import("./projectcat-b7152628.js"), "../addon/tk_business/views/projectuser/components/projectuser-edit.vue": () => import("./projectuser-edit-655f2c08.js"), "../addon/tk_business/views/projectuser/projectuser.vue": () => import("./projectuser-598db313.js"), "../addon/tk_business/views/update/index.vue": () => import("./index-14f81ad5.js"), "../addon/tk_business/views/user/components/user-edit.vue": () => import("./user-edit-655f2c08.js"), "../addon/tk_business/views/user/user.vue": () => import("./user-3d6fee81.js") }), createRoute = function(r, s = null) {
  const i = {
    path: `/${r.app_type}/${r.router_path}`,
    name: r.menu_key,
    meta: {
      title: r.menu_name,
      short_title: r.menu_short_name,
      icon: r.icon,
      type: r.menu_type,
      show: r.is_show,
      app: r.app_type,
      view: r.view_path,
      addon: r.addon,
      attr: r.menu_attr,
      parent_route: s && s.meta,
      sort: r.sort,
      componentName: r.menu_key
    }
  };
  if (r.menu_type == 1)
    if (r.addon) {
      let a = r.view_path;
      !a && r.router_path && (a = r.router_path), a && (i.component = loadAddonView(r.addon, a));
    } else
      i.component = modules[`../app/views/${r.view_path}.vue`];
  return i;
};
function formatRouters(r, s = null) {
  return r.map((i) => {
    const a = createRoute(i, s);
    return i.children != null && i.children && i.children.length && (a.children = formatRouters(i.children, a)), a;
  });
}
function findFirstValidRoute(r) {
  var s, i;
  for (const a of r) {
    if (((s = a.meta) == null ? void 0 : s.type) == 1 && ((i = a.meta) != null && i.show))
      return a.name;
    if (a.children) {
      const c = findFirstValidRoute(a.children);
      if (c)
        return c;
    }
  }
}
function findRules(r, s = []) {
  let i = [...s];
  for (const a of r)
    a.auth && Array.isArray(a.auth) && (i = i.concat(a.auth)), a.children && (i = findRules(a.children, i));
  return i;
}
const useTabbarStore = defineStore("tabbar", {
  state: () => ({
    curr: "",
    tabs: {}
  }),
  actions: {
    addTab(r) {
      var s;
      if (!(r.meta && r.meta.type != 1)) {
        if (this.tabs[r.name]) {
          this.tabs[r.name].query = r.query || {};
          return;
        }
        this.tabs[r.name] = {
          path: r.path,
          title: r.meta ? r.meta.title : "",
          name: r.name,
          query: r.query || {},
          componentName: (s = r.matched.at(-1)) == null ? void 0 : s.components.default.__name
        };
      }
    },
    removeTab(r) {
      delete this.tabs[r];
    },
    clearTab() {
      this.tabs = {};
    }
  },
  getters: {
    tabLength: (r) => Object.keys(r.tabs).length,
    tabNames: (r) => {
      const s = [];
      return useSystemStore().tab && Object.keys(r.tabs).forEach((i) => {
        s.push(r.tabs[i].componentName);
      }), s;
    }
  }
}), useTabbarStore$1 = useTabbarStore, test = {
  /**
   * 验证电子邮箱格式
   */
  email(r) {
    return /^\w+((-\w+)|(\.\w+))*\@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z0-9]+$/.test(r);
  },
  /**
   * 验证手机格式
   */
  mobile(r) {
    return /^1[23456789]\d{9}$/.test(r);
  },
  /**
   * 验证URL格式
   */
  url(r) {
    return /^((https|http|ftp|rtsp|mms):\/\/)(([0-9a-zA-Z_!~*'().&=+$%-]+: )?[0-9a-zA-Z_!~*'().&=+$%-]+@)?(([0-9]{1,3}.){3}[0-9]{1,3}|([0-9a-zA-Z_!~*'()-]+.)*([0-9a-zA-Z][0-9a-zA-Z-]{0,61})?[0-9a-zA-Z].[a-zA-Z]{2,6})(:[0-9]{1,4})?((\/?)|(\/[0-9a-zA-Z_!~*'().;?:@&=+$,%#-]+)+\/?)$/.test(r);
  },
  /**
   * 验证日期格式
   */
  date(r) {
    return r ? (this.number(r) && (r = +r), !/Invalid|NaN/.test(new Date(r).toString())) : !1;
  },
  /**
   * 验证ISO类型的日期格式
   */
  dateISO(r) {
    return /^\d{4}[\/\-](0?[1-9]|1[012])[\/\-](0?[1-9]|[12][0-9]|3[01])$/.test(r);
  },
  /**
   * 验证十进制数字
   */
  number(r) {
    return /^[\+-]?(\d+\.?\d*|\.\d+|\d\.\d+e\+\d+)$/.test(r);
  },
  /**
   * 验证字符串
   */
  string(r) {
    return typeof r == "string";
  },
  /**
   * 验证整数
   */
  digits(r) {
    return /^\d+$/.test(r);
  },
  /**
   * 验证身份证号码
   */
  idCard(r) {
    return /^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/.test(
      r
    );
  },
  /**
   * 是否车牌号
   */
  carNo(r) {
    const s = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领A-Z]{1}[A-Z]{1}(([0-9]{5}[DF]$)|([DF][A-HJ-NP-Z0-9][0-9]{4}$))/, i = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领A-Z]{1}[A-Z]{1}[A-HJ-NP-Z0-9]{4}[A-HJ-NP-Z0-9挂学警港澳]{1}$/;
    return r.length === 7 ? i.test(r) : r.length === 8 ? s.test(r) : !1;
  },
  /**
   * 金额,只允许2位小数
   */
  amount(r) {
    return /^[1-9]\d*(,\d{3})*(\.\d{1,2})?$|^0\.\d{1,2}$/.test(r);
  },
  /**
   * 验证小数
   */
  decimal(r, s) {
    const i = `^\\d+(?:\\.\\d{1,${s}})?$`;
    return new RegExp(i).test(r);
  },
  /**
   * 中文
   */
  chinese(r) {
    return /^[\u4e00-\u9fa5]+$/gi.test(r);
  },
  /**
   * 只能输入字母
   */
  letter(r) {
    return /^[a-zA-Z]*$/.test(r);
  },
  /**
   * 只能是字母或者数字
   */
  enOrNum(r) {
    return /^[0-9a-zA-Z]*$/g.test(r);
  },
  /**
   * 验证是否包含某个值
   */
  contains(r, s) {
    return r.indexOf(s) >= 0;
  },
  /**
   * 验证一个值范围[min, max]
   */
  range(r, s) {
    return r >= s[0] && r <= s[1];
  },
  /**
   * 验证一个长度范围[min, max]
   */
  rangeLength(r, s) {
    return r.length >= s[0] && r.length <= s[1];
  },
  /**
   * 是否固定电话
   */
  landline(r) {
    return /^\d{3,4}-\d{7,8}(-\d{3,4})?$/.test(r);
  },
  /**
   * 判断是否为空
   */
  empty(r) {
    switch (typeof r) {
      case "undefined":
        return !0;
      case "string":
        if (r.replace(/(^[ \t\n\r]*)|([ \t\n\r]*$)/g, "").length == 0)
          return !0;
        break;
      case "boolean":
        if (!r)
          return !0;
        break;
      case "number":
        if (r === 0 || isNaN(r))
          return !0;
        break;
      case "object":
        if (r === null || r.length === 0)
          return !0;
        for (const s in r)
          return !1;
        return !0;
    }
    return !1;
  },
  /**
   * 是否json字符串
   */
  jsonString(r) {
    if (typeof r == "string")
      try {
        const s = JSON.parse(r);
        return !!(typeof s == "object" && s);
      } catch {
        return !1;
      }
    return !1;
  },
  /**
   * 是否数组
   */
  array(r) {
    return typeof Array.isArray == "function" ? Array.isArray(r) : Object.prototype.toString.call(r) === "[object Array]";
  },
  /**
   * 是否对象
   */
  object(r) {
    return Object.prototype.toString.call(r) === "[object Object]";
  },
  /**
   * 是否短信验证码
   */
  code(r, s = 6) {
    return new RegExp(`^\\d{${s}}$`).test(r);
  },
  /**
   * 是否函数方法
   * @param {Object} value
   */
  func(r) {
    return typeof r == "function";
  },
  /**
   * 是否promise对象
   * @param {Object} value
   */
  promise(r) {
    return this.object(r) && this.func(r.then) && this.func(r.catch);
  },
  /** 是否图片格式
   * @param {Object} value
   */
  image(r) {
    const s = r.split("?")[0];
    return /\.(jpeg|jpg|gif|png|svg|jfif|bmp|dpg)/i.test(s);
  },
  /**
   * 是否视频格式
   * @param {Object} value
   */
  video(r) {
    return /\.(mp4|mpg|mpeg|dat|asf|avi|rm|rmvb|mov|wmv|flv|mkv|m3u8)/i.test(r);
  },
  /**
   * 是否为正则对象
   */
  regExp(r) {
    return r && Object.prototype.toString.call(r) === "[object RegExp]";
  },
  /**
   * 验证必填
   */
  require(r) {
    return /^\s*$/.test(r);
  }
}, Test = test, userStore = defineStore("user", {
  state: () => ({
    token: getToken() || "",
    userInfo: storage.get("userinfo") || {},
    siteInfo: null,
    routers: [],
    rules: [],
    addonIndexRoute: {}
  }),
  actions: {
    async getSiteInfo() {
      await getSiteInfo$1().then(({ data: r }) => {
        this.siteInfo = r, storage.set({ key: "siteId", data: r.site_id || 0 }), storage.set({ key: "siteInfo", data: r }), storage.set({ key: "comparisonSiteIdStorage", data: r.site_id || 0 });
      }).catch(() => {
      });
    },
    login(r, s) {
      return new Promise((i, a) => {
        login(r, s).then(async (c) => {
          s == "admin" && Test.empty(c.data.userrole) && storage.setPrefix("site"), this.token = c.data.token, this.userInfo = c.data.userinfo, this.siteInfo = c.data.site_info || {}, setToken(c.data.token), storage.set({ key: "userinfo", data: c.data.userinfo }), storage.set({ key: "siteId", data: c.data.site_id || 0 }), storage.set({ key: "siteInfo", data: c.data.site_info || {} }), storage.set({ key: "comparisonSiteIdStorage", data: c.data.site_id || 0 }), storage.set({ key: "comparisonTokenStorage", data: c.data.token }), i(c);
        }).catch((c) => {
          a(c);
        });
      });
    },
    clearRouters() {
      this.routers = [];
    },
    logout() {
      if (!this.token)
        return;
      this.token = "", this.userInfo = {}, this.siteInfo = {}, removeToken(), window.localStorage.removeItem("admin.token"), window.localStorage.removeItem("admin.userinfo"), window.localStorage.removeItem("admin.siteInfo"), window.localStorage.removeItem("site.token"), window.localStorage.removeItem("site.userinfo"), window.localStorage.removeItem("site.siteInfo"), storage.remove(["userinfo", "siteInfo", "darksideMarketingKeys", "defaultMarketingKeys"]), this.routers = [], this.rules = [], logout(), useTabbarStore$1().clearTab();
      const r = getAppType() == "admin" ? "/admin/login" : "/site/login";
      location.href = `${location.origin}${r}`;
    },
    getAuthMenusFn() {
      return new Promise((r, s) => {
        getAuthMenus({}).then((i) => {
          this.routers = formatRouters(i.data), this.routers.forEach((a, c) => {
            a.meta.addon !== "" && (a.children && a.children.length ? this.addonIndexRoute[a.meta.addon] = findFirstValidRoute(a.children) : this.addonIndexRoute[a.meta.addon] = a.name);
          }), this.rules = findRules(i.data), r(i);
        }).catch((i) => {
          s(i);
        });
      });
    },
    setUserInfo(r) {
      this.userInfo = r, storage.set({ key: "userinfo", data: r });
    }
  }
}), useUserStore = userStore;
class ErrorResponse {
  constructor(s, i, a) {
    z(this, "msg", "");
    z(this, "code", 0);
    z(this, "response", null);
    typeof s == "number" ? (this.code = s, this.msg = i || "", this.response = a) : (this.msg = s || "", this.code = 0, this.response = null);
  }
}
class Request {
  constructor() {
    z(this, "instance");
    z(this, "messageCache", /* @__PURE__ */ new Map());
    z(this, "CACHE_EXPIRY", 5e3);
    // 5秒内重复内容不再弹出，可自定义过期时间
    z(this, "MAX_CACHE_SIZE", 100);
    const s = envConfig.VITE_APP_BASE_URL || "/adminapi/";
    this.instance = axios$2.create({
      baseURL: s.endsWith("/") ? s : `${s}/`,
      timeout: 0,
      headers: {
        "Content-Type": "application/json",
        lang: storage.get("lang") ?? "zh-cn"
      }
    }), this.instance.interceptors.request.use(
      (i) => (getToken() && (i.headers[envConfig.VITE_REQUEST_HEADER_TOKEN_KEY] = getToken()), i.headers[envConfig.VITE_REQUEST_HEADER_SITEID_KEY] = storage.get("siteId") || 0, i),
      (i) => Promise.reject(new ErrorResponse(0, i.message, i.response))
    ), this.instance.interceptors.response.use(
      (i) => {
        if (i.request.responseType != "blob") {
          const a = i.data;
          return a.code != 1 ? (this.handleAuthError(a.code), a.code != 401 && i.config.showErrorMessage !== !1 && this.showElMessage({ message: a.msg, type: "error", dangerouslyUseHTMLString: !0, duration: 5e3 }), Promise.reject(a)) : (i.config.showSuccessMessage && ElMessage({ message: a.msg, type: "success" }), a);
        }
        return i.data;
      },
      (i) => (this.handleNetworkError(i), Promise.reject(new ErrorResponse(0, i.message, i.response || { status: 500, message: i.message })))
    );
  }
  /**
   * 发送get请求
   * @param url
   * @param config
   * @returns
   */
  get(s, i) {
    return this.instance.get(s, i);
  }
  /**
   * 发送post请求
   * @param url
   * @param data
   * @param config
   * @returns
   */
  post(s, i, a) {
    return this.instance.post(s, i, a);
  }
  /**
   * 发送put请求
   * @param url
   * @param data
   * @param config
   * @returns
   */
  put(s, i, a) {
    return this.instance.put(s, i, a);
  }
  /**
   * 发送delete请求
   * @param url
   * @param config
   * @returns
   */
  delete(s, i) {
    return this.instance.delete(s, i);
  }
  /**
   * 处理网络请求错误
   * @param err
   */
  handleNetworkError(s) {
    let i = "";
    if (s.response && s.response.status)
      switch (s.response.status) {
        case 400:
          i = t$1("axios.400");
          break;
        case 401:
          i = t$1("axios.401");
          break;
        case 403:
          i = t$1("axios.403");
          break;
        case 404:
          i = (isUrl(s.response.config.baseURL) ? s.response.config.baseURL : `${location.origin}${s.response.config.baseURL}`) + t$1("axios.baseUrlError");
          break;
        case 405:
          i = t$1("axios.405");
          break;
        case 408:
          i = t$1("axios.408");
          break;
        case 409:
          i = t$1("axios.409");
          break;
        case 500:
          i = t$1("axios.500");
          break;
        case 501:
          i = t$1("axios.501");
          break;
        case 502:
          i = t$1("axios.502");
          break;
        case 503:
          i = t$1("axios.503");
          break;
        case 504:
          i = t$1("axios.504");
          break;
        case 505:
          i = t$1("axios.505");
          break;
      }
    s.message.includes("timeout") && (i = t$1("axios.timeout")), s.code == "ERR_NETWORK" && (i = (isUrl(s.config.baseURL) ? s.config.baseURL : `${location.origin}${s.config.baseURL}`) + t$1("axios.baseUrlError")), s.config.showErrorMessage !== !1 && i && this.showElMessage({ dangerouslyUseHTMLString: !0, duration: 5e3, message: i, type: "error" });
  }
  handleAuthError(s) {
    switch (s) {
      case 401:
        useUserStore().logout();
        break;
    }
  }
  showElMessage(s) {
    const i = s.message, a = Date.now(), c = this.messageCache.get(i);
    if ((!c || a - c.timestamp > this.CACHE_EXPIRY) && (this.messageCache.set(i, { timestamp: a }), ElMessage(s)), this.messageCache.size > this.MAX_CACHE_SIZE)
      for (const [u, l] of this.messageCache.entries())
        a - l.timestamp > this.CACHE_EXPIRY && this.messageCache.delete(u);
  }
}
const request = new Request();
function e(r, s) {
  r = r.replace(/=/g, "");
  var i = [];
  switch (s.constructor) {
    case String:
    case Number:
    case Boolean:
      i.push(encodeURIComponent(r) + "=" + encodeURIComponent(s));
      break;
    case Array:
      s.forEach(function(a) {
        i = i.concat(e(r + "[]=", a));
      });
      break;
    case Object:
      Object.keys(s).forEach(function(a) {
        var c = s[a];
        i = i.concat(e(r + "[" + a + "]", c));
      });
  }
  return i;
}
function t(r) {
  var s = [];
  return r.forEach(function(i) {
    typeof i == "string" ? s.push(i) : s = s.concat(t(i));
  }), s;
}
/**
 * Vue Jsonp.
 * # Carry Your World #
 *
 * @author: LancerComet
 * @license: MIT
 */
var n = { install: function(r) {
  r.prototype.$jsonp = o;
} };
function o(r, s, i) {
  if (s === void 0 && (s = {}), typeof r != "string")
    throw new Error('[Vue-jsonp] Type of param "url" is not string.');
  if (typeof s != "object" || !s)
    throw new Error("[Vue-jsonp] Invalid params, should be an object.");
  return i = typeof i == "number" ? i : 5e3, new Promise(function(a, c) {
    var u = typeof s.callbackQuery == "string" ? s.callbackQuery : "callback", l = typeof s.callbackName == "string" ? s.callbackName : "jsonp_" + (Math.floor(1e5 * Math.random()) * Date.now()).toString(16);
    s[u] = l, delete s.callbackQuery, delete s.callbackName;
    var p = [];
    Object.keys(s).forEach(function(g) {
      p = p.concat(e(g, s[g]));
    });
    var d = t(p).join("&"), m = function() {
      v(), clearTimeout(h), c({ status: 400, statusText: "Bad Request" });
    }, v = function() {
      w.removeEventListener("error", m);
    }, f = function() {
      document.body.removeChild(w), delete window[l];
    }, h = null;
    i > -1 && (h = setTimeout(function() {
      v(), f(), c({ statusText: "Request Timeout", status: 408 });
    }, i)), window[l] = function(g) {
      clearTimeout(h), v(), f(), a(g);
    };
    var w = document.createElement("script");
    w.addEventListener("error", m), w.src = r + (/\?/.test(r) ? "&" : "?") + d, document.body.appendChild(w);
  });
}
const geometry$1 = {}, createCircle$1 = (r, s, i, a) => {
  var m, v, f;
  const c = window.TMap, u = c.LatLng;
  if (!c.tools) {
    setTimeout(() => createCircle$1(r, s, i), 300);
    return;
  }
  s.radius = s.radius ?? 1e3, s.center = s.center ?? { lat: r.getCenter().lat, lng: r.getCenter().lng };
  const l = [
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255)
  ];
  if (geometry$1[s.key])
    try {
      geometry$1[s.key].graphical.remove(s.key), (m = geometry$1[s.key].editor) == null || m.delete();
    } catch {
    }
  const p = new c.MultiCircle({
    map: r,
    styles: {
      circle: new c.CircleStyle({
        color: `rgba(${l.toString()}, .4)`,
        showBorder: !0,
        borderColor: `rgb(${l.toString()})`,
        borderWidth: 2
      }),
      highlight: new c.CircleStyle({
        color: "rgba(255, 255, 0, 0.6)",
        showBorder: !0,
        borderColor: "rgb(255,200,0)",
        borderWidth: 3
      })
    },
    geometries: [
      {
        styleId: "circle",
        center: new u(s.center.lat, s.center.lng),
        radius: parseInt(s.radius),
        id: s.key
      }
    ]
  });
  let d = new c.tools.GeometryEditor({
    map: r,
    overlayList: [
      {
        overlay: p,
        id: s.key,
        selectedStyleId: "highlight"
      }
    ],
    actionMode: ((f = (v = c.tools.constants) == null ? void 0 : v.EDITOR_ACTION) == null ? void 0 : f.INTERACT) || 0,
    activeOverlayId: null,
    selectable: !0,
    snappable: !0
  });
  d.setKeyboardDeleteEnable(!1), d.on("adjust_start", () => currentMap$1 == null ? void 0 : currentMap$1.setDraggable(!1)), d.on("adjust_complete", (h) => {
    h != null && h.center && h.radius !== void 0 && (s.center = { ...h.center }, s.radius = Math.round(Number(h.radius))), a && a({ ...s }), setTimeout(() => currentMap$1 == null ? void 0 : currentMap$1.setDraggable(!0), 100);
  }), d.on("adjust", (h) => {
    h != null && h.center && h.radius !== void 0 && (s.center = { ...h.center }, s.radius = Math.round(Number(h.radius))), a && a({ ...s });
  }), d.on("select", () => {
    i && i(s.key);
  }), p.on("click", () => {
    d.select([s.key]), i && i(s.key);
  }), geometry$1[s.key] = { graphical: p, editor: d };
}, createPolygon$1 = (r, s, i, a) => {
  var f, h, w;
  const c = window.TMap, u = c.LatLng;
  if (!c.tools) {
    setTimeout(() => createPolygon$1(r, s, i, a), 300);
    return;
  }
  const { lat: l, lng: p } = r.getCenter();
  s.paths = s.paths ?? [
    { lat: l + 0.01, lng: p + 0.01 },
    { lat: l - 0.01, lng: p + 0.01 },
    { lat: l - 0.01, lng: p - 0.01 },
    { lat: l + 0.01, lng: p - 0.01 }
  ];
  const d = [
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255)
  ];
  if (geometry$1[s.key])
    try {
      geometry$1[s.key].graphical.remove(s.key), (f = geometry$1[s.key].editor) == null || f.delete();
    } catch {
    }
  const m = new c.MultiPolygon({
    map: r,
    styles: {
      polygon: new c.PolygonStyle({
        color: `rgba(${d.toString()}, .4)`,
        showBorder: !0,
        borderColor: `rgb(${d.toString()})`,
        borderWidth: 2
      }),
      highlight: new c.PolygonStyle({ color: "rgba(255, 255, 0, 0.6)" })
    },
    geometries: [
      {
        id: s.key,
        styleId: "polygon",
        paths: s.paths.map((g) => new u(g.lat, g.lng))
      }
    ]
  });
  let v = new c.tools.GeometryEditor({
    map: r,
    overlayList: [
      {
        overlay: m,
        id: s.key,
        selectedStyleId: "highlight"
      }
    ],
    actionMode: ((w = (h = c.tools.constants) == null ? void 0 : h.EDITOR_ACTION) == null ? void 0 : w.INTERACT) || 0,
    activeOverlayId: null,
    selectable: !0,
    snappable: !0
  });
  v.setKeyboardDeleteEnable(!1), v.on("adjust_start", () => currentMap$1 == null ? void 0 : currentMap$1.setDraggable(!1)), v.on("adjust_complete", (g) => {
    g != null && g.paths && (s.paths = g.paths.map((_) => ({ lat: _.lat, lng: _.lng }))), a && a({ ...s }), setTimeout(() => currentMap$1 == null ? void 0 : currentMap$1.setDraggable(!0), 100);
  }), v.on("adjust", (g) => {
    g != null && g.paths && (s.paths = g.paths.map((_) => ({ lat: _.lat, lng: _.lng }))), a && a({ ...s });
  }), v.on("select", () => {
    i && i(s.key);
  }), m.on("click", () => {
    v.select([s.key]), i && i(s.key);
  }), geometry$1[s.key] = { graphical: m, editor: v };
}, deleteGeometry$1 = (r) => {
  var s, i;
  if (geometry$1[r])
    try {
      (s = geometry$1[r].graphical) == null || s.remove(r), (i = geometry$1[r].editor) == null || i.delete(), delete geometry$1[r];
    } catch (a) {
      console.warn("删除图形失败:", a);
    }
}, clearAllGeometry$1 = () => {
  Object.keys(geometry$1).forEach(deleteGeometry$1);
};
let currentMap$1 = null;
const setMapInstance$1 = (r) => {
  currentMap$1 = r;
}, selectGeometry$1 = (r) => {
  var s, i, a, c, u;
  if ((s = geometry$1[r]) != null && s.editor)
    try {
      Object.keys(geometry$1).forEach((l) => {
        var p, d, m, v, f;
        l !== r && ((p = geometry$1[l]) != null && p.editor) && ((m = (d = geometry$1[l].editor).deselect) == null || m.call(d), (f = (v = geometry$1[l].editor).setActiveOverlay) == null || f.call(v, null));
      }), (a = (i = geometry$1[r].editor).select) == null || a.call(i, [r]), (u = (c = geometry$1[r].editor).setActiveOverlay) == null || u.call(c, r);
    } catch {
    }
}, deselectAllGeometry$1 = () => {
  Object.keys(geometry$1).forEach((r) => {
    var s, i, a, c, u, l;
    (a = (i = (s = geometry$1[r]) == null ? void 0 : s.editor) == null ? void 0 : i.deselect) == null || a.call(i), (l = (u = (c = geometry$1[r]) == null ? void 0 : c.editor) == null ? void 0 : u.setActiveOverlay) == null || l.call(u, null);
  }), currentMap$1 == null || currentMap$1.setDraggable(!0);
}, createMarker$1 = (r) => {
  const s = window.TMap, i = s.LatLng;
  return new s.MultiMarker({
    map: r,
    geometries: [
      {
        id: "center",
        position: r.getCenter()
      }
    ]
  });
}, latLngToAddress$1 = (r) => o(`https://apis.map.qq.com/ws/geocoder/v1/?key=${r.mapKey}&location=${r.lat},${r.lng}&output=jsonp&callback=latLngToAddress`, { callbackName: "latLngToAddress" }), addressToLatLng$1 = (r) => o(`https://apis.map.qq.com/ws/geocoder/v1/?key=${r.mapKey}&address=${r.address}&output=jsonp&callback=addressToLatLng`, { callbackName: "addressToLatLng" }), coreVueModules = {
  .../* @__PURE__ */ Object.assign({ "../app/components/cloud-build/index.vue": () => import("./index-5601d2ca.js"), "../app/components/upgrade-log/index.vue": () => import("./index-4a3b9943.js"), "../app/components/upgrade/index.vue": () => import("./index-f4999ccb.js"), "../app/components/user-info-edit/index.vue": () => import("./index-de7ceb48.js"), "../app/components/weappupload/index.vue": () => import("./index-9b91187b.js"), "../app/views/app/authorize.vue": () => import("./authorize-3bad57d2.js"), "../app/views/app/index.vue": () => import("./index-f13acd4b.js"), "../app/views/app/marketing.vue": () => import("./marketing-c42b7740.js"), "../app/views/app/upgrade.vue": () => import("./upgrade-d46d756a.js"), "../app/views/auth/components/edit-menu.vue": () => import("./edit-menu-794d4c86.js"), "../app/views/auth/components/edit-role.vue": () => import("./edit-role-3423acbc.js"), "../app/views/auth/components/edit-user.vue": () => import("./edit-user-8bf8d6a2.js"), "../app/views/auth/components/select-menu-item.vue": () => import("./select-menu-item-65e666c1.js"), "../app/views/auth/components/user-log-detail.vue": () => import("./user-log-detail-12e3013e.js"), "../app/views/auth/log.vue": () => import("./log-47323a5a.js"), "../app/views/auth/menu.vue": () => import("./menu-e5b92bf3.js"), "../app/views/auth/role.vue": () => import("./role-55575784.js"), "../app/views/auth/site_menu.vue": () => import("./site_menu-c2abd0c7.js"), "../app/views/auth/user.vue": () => import("./user-03f743ef.js"), "../app/views/channel/aliapp/access.vue": () => import("./access-845067b1.js"), "../app/views/channel/aliapp/config.vue": () => import("./config-3ac1a4e4.js"), "../app/views/channel/aliapp/course.vue": () => import("./course-b4388707.js"), "../app/views/channel/app/access.vue": () => import("./access-a78e14ac.js"), "../app/views/channel/app/components/app-version-edit.vue": () => import("./app-version-edit-03f164a9.js"), "../app/views/channel/app/components/generate-sing-cert.vue": () => import("./generate-sing-cert-68da952b.js"), "../app/views/channel/app/config.vue": () => import("./config-9b5d310f.js"), "../app/views/channel/app/version.vue": () => import("./version-3659d92c.js"), "../app/views/channel/h5/config.vue": () => import("./config-12bd4951.js"), "../app/views/channel/pc/config.vue": () => import("./config-e441c6dc.js"), "../app/views/channel/weapp/access.vue": () => import("./access-416f7751.js"), "../app/views/channel/weapp/code.vue": () => import("./code-a8de72c3.js"), "../app/views/channel/weapp/components/modify-domain.vue": () => import("./modify-domain-560e499c.js"), "../app/views/channel/weapp/components/modify-privacy-agreement.vue": () => import("./modify-privacy-agreement-897d3a29.js"), "../app/views/channel/weapp/components/setting-list.vue": () => import("./setting-list-82ec434f.js"), "../app/views/channel/weapp/config.vue": () => import("./config-e6d20b86.js"), "../app/views/channel/weapp/course.vue": () => import("./course-b06b5a1c.js"), "../app/views/channel/weapp/template.vue": () => import("./template-10307c1c.js"), "../app/views/channel/wechat/access.vue": () => import("./access-ffb320b0.js"), "../app/views/channel/wechat/components/menu-form.vue": () => import("./menu-form-b0f09013.js"), "../app/views/channel/wechat/components/news-card.vue": () => import("./news-card-8b1471ef.js"), "../app/views/channel/wechat/components/reply-form.vue": () => import("./reply-form-01b9d16b.js"), "../app/views/channel/wechat/components/select-wechat-media.vue": () => import("./select-wechat-media-c659643d.js"), "../app/views/channel/wechat/components/upload-media.vue": () => import("./upload-media-539397f5.js"), "../app/views/channel/wechat/config.vue": () => import("./config-9215af23.js"), "../app/views/channel/wechat/course.vue": () => import("./course-1e552719.js"), "../app/views/channel/wechat/keyword_reply_edit.vue": () => import("./keyword_reply_edit-5bff8c84.js"), "../app/views/channel/wechat/menu.vue": () => import("./menu-5ad32413.js"), "../app/views/channel/wechat/reply.vue": () => import("./reply-8b2083c8.js"), "../app/views/channel/wechat/template.vue": () => import("./template-dd40015b.js"), "../app/views/dict/components/dict.vue": () => import("./dict-475a9a63.js"), "../app/views/dict/components/edit.vue": () => import("./edit-8a5eca51.js"), "../app/views/dict/list.vue": () => import("./list-34fcabd4.js"), "../app/views/diy/components/add-theme.vue": () => import("./add-theme-9e73b24a.js").then((r) => r.a), "../app/views/diy/components/edit-active-cube.vue": () => import("./edit-active-cube-a2f5e283.js").then((r) => r._), "../app/views/diy/components/edit-carousel-search.vue": () => import("./edit-carousel-search-4deeb582.js").then((r) => r._), "../app/views/diy/components/edit-float-btn.vue": () => import("./edit-float-btn-9fa69754.js").then((r) => r._), "../app/views/diy/components/edit-graphic-nav.vue": () => import("./edit-graphic-nav-8cc1a73c.js").then((r) => r._), "../app/views/diy/components/edit-horz-blank.vue": () => import("./edit-horz-blank-a757a7c0.js").then((r) => r._), "../app/views/diy/components/edit-horz-line.vue": () => import("./edit-horz-line-02e169d2.js").then((r) => r._), "../app/views/diy/components/edit-hot-area.vue": () => import("./edit-hot-area-8266dcdf.js").then((r) => r._), "../app/views/diy/components/edit-image-ads.vue": () => import("./edit-image-ads-04d57f1b.js").then((r) => r._), "../app/views/diy/components/edit-member-info.vue": () => import("./edit-member-info-9eca8d83.js").then((r) => r._), "../app/views/diy/components/edit-member-level.vue": () => import("./edit-member-level-db6676f3.js").then((r) => r._), "../app/views/diy/components/edit-notice.vue": () => import("./edit-notice-f81f9efc.js").then((r) => r._), "../app/views/diy/components/edit-page.vue": () => import("./edit-page-9c682989.js").then((r) => r._), "../app/views/diy/components/edit-picture-show.vue": () => import("./edit-picture-show-e3537134.js").then((r) => r._), "../app/views/diy/components/edit-rich-text.vue": () => import("./edit-rich-text-aacb9e29.js").then((r) => r._), "../app/views/diy/components/edit-rubik-cube.vue": () => import("./edit-rubik-cube-dce21357.js").then((r) => r._), "../app/views/diy/components/edit-text.vue": () => import("./edit-text-8265aef2.js").then((r) => r._), "../app/views/diy/components/edit-theme.vue": () => import("./edit-theme-1779de6c.js").then((r) => r.a), "../app/views/diy/components/tabbar-select-popup.vue": () => import("./tabbar-select-popup-a7f96dea.js").then((r) => r._), "../app/views/diy/components/theme-list.vue": () => import("./theme-list-860c4dc3.js").then((r) => r._), "../app/views/diy/edit.vue": () => import("./edit-affa8112.js"), "../app/views/diy/index.vue": () => import("./index-8c62bc52.js"), "../app/views/diy/list.vue": () => import("./list-744d9230.js"), "../app/views/diy/member.vue": () => import("./member-1a2808ee.js"), "../app/views/diy/route.vue": () => import("./route-d0a00106.js"), "../app/views/diy/tabbar.vue": () => import("./tabbar-89757e39.js"), "../app/views/diy/tabbar_edit.vue": () => import("./tabbar_edit-80109d53.js"), "../app/views/diy/theme_style.vue": () => import("./theme_style-f86661eb.js"), "../app/views/diy_form/components/detail-form-image.vue": () => import("./detail-form-image-d4730757.js").then((r) => r._), "../app/views/diy_form/components/detail-form-render.vue": () => import("./detail-form-render-645a4e04.js").then((r) => r._), "../app/views/diy_form/components/edit-form-address.vue": () => import("./edit-form-address-a6712200.js").then((r) => r._), "../app/views/diy_form/components/edit-form-checkbox.vue": () => import("./edit-form-checkbox-ae613f7f.js").then((r) => r._), "../app/views/diy_form/components/edit-form-date-scope.vue": () => import("./edit-form-date-scope-7e389d36.js").then((r) => r._), "../app/views/diy_form/components/edit-form-date.vue": () => import("./edit-form-date-6e1993ea.js").then((r) => r._), "../app/views/diy_form/components/edit-form-email.vue": () => import("./edit-form-email-95bd77bb.js").then((r) => r._), "../app/views/diy_form/components/edit-form-file.vue": () => import("./edit-form-file-fd88fd6b.js").then((r) => r._), "../app/views/diy_form/components/edit-form-identity.vue": () => import("./edit-form-identity-0a63fb2d.js").then((r) => r._), "../app/views/diy_form/components/edit-form-image.vue": () => import("./edit-form-image-84dc6030.js").then((r) => r._), "../app/views/diy_form/components/edit-form-input.vue": () => import("./edit-form-input-ae1a2c01.js").then((r) => r._), "../app/views/diy_form/components/edit-form-location.vue": () => import("./edit-form-location-4e81ba5b.js").then((r) => r._), "../app/views/diy_form/components/edit-form-mobile.vue": () => import("./edit-form-mobile-89d88b72.js").then((r) => r._), "../app/views/diy_form/components/edit-form-number.vue": () => import("./edit-form-number-191d6572.js").then((r) => r._), "../app/views/diy_form/components/edit-form-radio.vue": () => import("./edit-form-radio-7c07bfa1.js").then((r) => r._), "../app/views/diy_form/components/edit-form-submit.vue": () => import("./edit-form-submit-0ce2311c.js").then((r) => r._), "../app/views/diy_form/components/edit-form-table.vue": () => import("./edit-form-table-564b27a3.js").then((r) => r._), "../app/views/diy_form/components/edit-form-textarea.vue": () => import("./edit-form-textarea-841ab073.js").then((r) => r._), "../app/views/diy_form/components/edit-form-time-scope.vue": () => import("./edit-form-time-scope-a8000689.js").then((r) => r._), "../app/views/diy_form/components/edit-form-time.vue": () => import("./edit-form-time-7ba0db3b.js").then((r) => r._), "../app/views/diy_form/components/edit-form-video.vue": () => import("./edit-form-video-204956d2.js").then((r) => r._), "../app/views/diy_form/components/edit-form-wechat-name.vue": () => import("./edit-form-wechat-name-12b45dd3.js").then((r) => r._), "../app/views/diy_form/components/form-select-content.vue": () => import("./form-select-content-0766ab22.js").then((r) => r._), "../app/views/diy_form/components/form-submit-popup.vue": () => import("./form-submit-popup-f541ad3e.js").then((r) => r._), "../app/views/diy_form/components/form-write-popup.vue": () => import("./form-write-popup-b297ec0a.js").then((r) => r._), "../app/views/diy_form/edit.vue": () => import("./edit-59fb64d1.js"), "../app/views/diy_form/list.vue": () => import("./list-228d9334.js"), "../app/views/diy_form/records.vue": () => import("./records-c7608089.js"), "../app/views/error/404.vue": () => import("./404-4e4ba735.js"), "../app/views/finance/account.vue": () => import("./account-4d0e4c15.js"), "../app/views/finance/cash_out.vue": () => import("./cash_out-22953d14.js"), "../app/views/finance/components/refund-detail.vue": () => import("./refund-detail-0604d455.js"), "../app/views/finance/offlinepay.vue": () => import("./offlinepay-5c6b31c5.js"), "../app/views/finance/pay_detail.vue": () => import("./pay_detail-f9a28352.js"), "../app/views/finance/pay_refund.vue": () => import("./pay_refund-0f9469e5.js"), "../app/views/finance/refund_detail.vue": () => import("./refund_detail-786ffd4c.js"), "../app/views/home/edit_personal.vue": () => import("./edit_personal-ee81c149.js"), "../app/views/home/index.vue": () => import("./index-930b0678.js"), "../app/views/home/personal.vue": () => import("./personal-b321f22a.js"), "../app/views/index/app_manage.vue": () => import("./app_manage-4ca8185f.js"), "../app/views/index/index.vue": () => import("./index-cf52fab7.js"), "../app/views/index/preview.vue": () => import("./preview-bcb7cc9d.js"), "../app/views/index/store.vue": () => import("./store-1830fc2a.js"), "../app/views/index/tools.vue": () => import("./tools-11da0110.js"), "../app/views/index/wxoplatform_callback.vue": () => import("./wxoplatform_callback-537ab4b0.js"), "../app/views/login/index.vue": () => import("./index-ff686aff.js"), "../app/views/marketing/components/sign-continue.vue": () => import("./sign-continue-d9b1720a.js"), "../app/views/marketing/components/sign-day.vue": () => import("./sign-day-0171196e.js"), "../app/views/marketing/components/verify-detail.vue": () => import("./verify-detail-432c96e9.js"), "../app/views/marketing/sign_config.vue": () => import("./sign_config-68070ca6.js"), "../app/views/marketing/sign_list.vue": () => import("./sign_list-039d028a.js"), "../app/views/marketing/verifier.vue": () => import("./verifier-1715adfc.js"), "../app/views/marketing/verify.vue": () => import("./verify-aff02a58.js"), "../app/views/marketing/verify_detail.vue": () => import("./verify_detail-3a770cfc.js"), "../app/views/marketing/verify_index.vue": () => import("./verify_index-03d21b97.js"), "../app/views/member/balance.vue": () => import("./balance-ed3465db.js"), "../app/views/member/commission.vue": () => import("./commission-012eedca.js"), "../app/views/member/components/add-member.vue": () => import("./add-member-df7c63bf.js"), "../app/views/member/components/benefits-discount.vue": () => import("./benefits-discount-92bf3246.js"), "../app/views/member/components/detail-member.vue": () => import("./detail-member-f2c6c091.js"), "../app/views/member/components/edit-label.vue": () => import("./edit-label-3cc96831.js"), "../app/views/member/components/edit-member.vue": () => import("./edit-member-d8a4faaf.js"), "../app/views/member/components/gift-balance.vue": () => import("./gift-balance-5578d7bc.js"), "../app/views/member/components/gift-point.vue": () => import("./gift-point-61d39e79.js"), "../app/views/member/components/growth-rule-register.vue": () => import("./growth-rule-register-578dafc0.js"), "../app/views/member/components/member-balance-edit.vue": () => import("./member-balance-edit-460330e0.js"), "../app/views/member/components/member-balance-info.vue": () => import("./member-balance-info-a3ae24e5.js"), "../app/views/member/components/member-benefits.vue": () => import("./member-benefits-b8908d83.js"), "../app/views/member/components/member-commission-info.vue": () => import("./member-commission-info-e1ffa4ff.js"), "../app/views/member/components/member-gift.vue": () => import("./member-gift-1c92533c.js"), "../app/views/member/components/member-money-info.vue": () => import("./member-money-info-f20fba50.js"), "../app/views/member/components/member-point-edit.vue": () => import("./member-point-edit-c34ad1ec.js"), "../app/views/member/components/member-point-info.vue": () => import("./member-point-info-66700d34.js"), "../app/views/member/components/point-rule-register.vue": () => import("./point-rule-register-cb4dec30.js"), "../app/views/member/growth.vue": () => import("./growth-3e4dd89d.js"), "../app/views/member/label.vue": () => import("./label-bbad8d26.js"), "../app/views/member/level.vue": () => import("./level-e8ce551c.js"), "../app/views/member/level_edit.vue": () => import("./level_edit-d1a34b06.js"), "../app/views/member/member.vue": () => import("./member-0cd0ba51.js"), "../app/views/member/member_detail.vue": () => import("./member_detail-ce94ef50.js"), "../app/views/member/point.vue": () => import("./point-a6ee4f1c.js"), "../app/views/poster/components/edit-draw.vue": () => import("./edit-draw-bec882c7.js").then((r) => r._), "../app/views/poster/components/edit-friendspay-message.vue": () => import("./edit-friendspay-message-319e8a86.js").then((r) => r._), "../app/views/poster/components/edit-friendspay-money.vue": () => import("./edit-friendspay-money-751e0db8.js").then((r) => r._), "../app/views/poster/components/edit-headimg.vue": () => import("./edit-headimg-c5098257.js").then((r) => r._), "../app/views/poster/components/edit-image.vue": () => import("./edit-image-321353ad.js").then((r) => r._), "../app/views/poster/components/edit-nickname.vue": () => import("./edit-nickname-86bfb3c7.js").then((r) => r._), "../app/views/poster/components/edit-page.vue": () => import("./edit-page-6a65d5ec.js").then((r) => r._), "../app/views/poster/components/edit-qrcode.vue": () => import("./edit-qrcode-94dd37c8.js").then((r) => r._), "../app/views/poster/components/edit-text.vue": () => import("./edit-text-15e56352.js").then((r) => r._), "../app/views/poster/components/preview-draw.vue": () => import("./preview-draw-c5c041ae.js").then((r) => r._), "../app/views/poster/components/preview-friendspay-message.vue": () => import("./preview-friendspay-message-fc807b28.js").then((r) => r._), "../app/views/poster/components/preview-friendspay-money.vue": () => import("./preview-friendspay-money-daa89af1.js").then((r) => r._), "../app/views/poster/components/preview-headimg.vue": () => import("./preview-headimg-6e2fcfdd.js").then((r) => r._), "../app/views/poster/components/preview-image.vue": () => import("./preview-image-9ee49fb0.js").then((r) => r._), "../app/views/poster/components/preview-nickname.vue": () => import("./preview-nickname-03d98974.js").then((r) => r._), "../app/views/poster/components/preview-qrcode.vue": () => import("./preview-qrcode-26046ddb.js").then((r) => r._), "../app/views/poster/components/preview-text.vue": () => import("./preview-text-28da4f30.js").then((r) => r._), "../app/views/poster/edit.vue": () => import("./edit-c46db85d.js"), "../app/views/poster/list.vue": () => import("./list-36759fa1.js"), "../app/views/printer/edit.vue": () => import("./edit-9bf68dcd.js"), "../app/views/printer/list.vue": () => import("./list-cbe25f9a.js"), "../app/views/printer/template_edit.vue": () => import("./template_edit-d89a6d60.js"), "../app/views/printer/template_list.vue": () => import("./template_list-a13e4a04.js"), "../app/views/setting/adminlogin.vue": () => import("./adminlogin-93b0b8b3.js"), "../app/views/setting/agreement.vue": () => import("./agreement-e5a0f259.js"), "../app/views/setting/agreement_edit.vue": () => import("./agreement_edit-63cee4ce.js"), "../app/views/setting/cash_out.vue": () => import("./cash_out-62f9ec77.js"), "../app/views/setting/components/cron-info.vue": () => import("./cron-info-3a5c0d0c.js"), "../app/views/setting/components/notice-records-info.vue": () => import("./notice-records-info-53680879.js"), "../app/views/setting/components/notice-sms.vue": () => import("./notice-sms-c58fd875.js"), "../app/views/setting/components/notice-weapp.vue": () => import("./notice-weapp-9fbd5de1.js"), "../app/views/setting/components/notice-wechat.vue": () => import("./notice-wechat-95453192.js"), "../app/views/setting/components/pay-alipay.vue": () => import("./pay-alipay-901b1b51.js"), "../app/views/setting/components/pay-friendspay.vue": () => import("./pay-friendspay-9f3dca1a.js"), "../app/views/setting/components/pay-offlinepay.vue": () => import("./pay-offlinepay-63c4434a.js"), "../app/views/setting/components/pay-wechatpay.vue": () => import("./pay-wechatpay-b192793b.js"), "../app/views/setting/components/sms-ali.vue": () => import("./sms-ali-5a2c4238.js"), "../app/views/setting/components/sms-niu.vue": () => import("./sms-niu-575f4875.js"), "../app/views/setting/components/sms-records-info.vue": () => import("./sms-records-info-108199ee.js"), "../app/views/setting/components/sms-tencent.vue": () => import("./sms-tencent-68b37416.js"), "../app/views/setting/components/sms_niu_login.vue": () => import("./sms_niu_login-198bc6e5.js"), "../app/views/setting/components/sms_recharge.vue": () => import("./sms_recharge-f1336354.js"), "../app/views/setting/components/sms_recharge_record.vue": () => import("./sms_recharge_record-754d6e34.js"), "../app/views/setting/components/sms_send.vue": () => import("./sms_send-c8da393c.js"), "../app/views/setting/components/sms_signature.vue": () => import("./sms_signature-80440559.js"), "../app/views/setting/components/sms_template.vue": () => import("./sms_template-5a097be0.js"), "../app/views/setting/components/storage-ali.vue": () => import("./storage-ali-c8d19957.js"), "../app/views/setting/components/storage-local.vue": () => import("./storage-local-82327ea8.js"), "../app/views/setting/components/storage-qiniu.vue": () => import("./storage-qiniu-e4f6c661.js"), "../app/views/setting/components/storage-tencent.vue": () => import("./storage-tencent-df0e5500.js"), "../app/views/setting/copyright.vue": () => import("./copyright-a923100b.js"), "../app/views/setting/developer_token.vue": () => import("./developer_token-8fe3097a.js"), "../app/views/setting/export.vue": () => import("./export-b9a42e44.js"), "../app/views/setting/growth_rule.vue": () => import("./growth_rule-6d03f668.js"), "../app/views/setting/layout.vue": () => import("./layout-c6e55220.js"), "../app/views/setting/login.vue": () => import("./login-cd8aa48f.js"), "../app/views/setting/map.vue": () => import("./map-c62c88a4.js"), "../app/views/setting/member.vue": () => import("./member-38b51e0d.js"), "../app/views/setting/notice.vue": () => import("./notice-7e812c0e.js"), "../app/views/setting/notice_records.vue": () => import("./notice_records-ceca70f4.js"), "../app/views/setting/oplatform.vue": () => import("./oplatform-35bc8b90.js"), "../app/views/setting/pay.vue": () => import("./pay-17cd51a9.js"), "../app/views/setting/point_rule.vue": () => import("./point_rule-3f0472ee.js"), "../app/views/setting/sms.vue": () => import("./sms-bec4cebd.js"), "../app/views/setting/sms_niu.vue": () => import("./sms_niu-9b6f4546.js"), "../app/views/setting/sms_niu_pay_result.vue": () => import("./sms_niu_pay_result-05b06747.js"), "../app/views/setting/sms_records.vue": () => import("./sms_records-2be38c45.js"), "../app/views/setting/storage.vue": () => import("./storage-8a7fd4b4.js"), "../app/views/setting/system.vue": () => import("./system-31c85e6d.js"), "../app/views/setting/transfer.vue": () => import("./transfer-faa54e2b.js"), "../app/views/setting/transfer_scene.vue": () => import("./transfer_scene-6a29653d.js"), "../app/views/setting/weapp.vue": () => import("./weapp-da46ba45.js"), "../app/views/site/components/create-site-limit.vue": () => import("./create-site-limit-971ef285.js"), "../app/views/site/components/edit-site.vue": () => import("./edit-site-3f4854b1.js"), "../app/views/site/components/user-edit.vue": () => import("./user-edit-42a8da54.js"), "../app/views/site/components/user-info.vue": () => import("./user-info-6ac9a5e9.js"), "../app/views/site/group.vue": () => import("./group-e30ffd07.js"), "../app/views/site/group_edit.vue": () => import("./group_edit-1c01d77e.js"), "../app/views/site/info.vue": () => import("./info-cd2d51eb.js"), "../app/views/site/list.vue": () => import("./list-e27197ba.js"), "../app/views/site/manage.vue": () => import("./manage-1878cab0.js"), "../app/views/site/user.vue": () => import("./user-d15d2f89.js"), "../app/views/site/user_info.vue": () => import("./user_info-7e77b80c.js"), "../app/views/tools/addon/edit.vue": () => import("./edit-7f451eff.js"), "../app/views/tools/addon/index.vue": () => import("./index-009fd0af.js"), "../app/views/tools/addon/list.vue": () => import("./list-9bad95b9.js"), "../app/views/tools/attachment.vue": () => import("./attachment-5c98dcd9.js"), "../app/views/tools/backup_records.vue": () => import("./backup_records-40ff74da.js"), "../app/views/tools/cloud_compile.vue": () => import("./cloud_compile-b5d55351.js"), "../app/views/tools/code/components/add-table.vue": () => import("./add-table-a0dff495.js"), "../app/views/tools/code/components/edit-associated.vue": () => import("./edit-associated-2087c0a2.js"), "../app/views/tools/code/components/edit-verify.vue": () => import("./edit-verify-f4a59ea0.js"), "../app/views/tools/code/components/edit-view-type.vue": () => import("./edit-view-type-02f64ec8.js"), "../app/views/tools/code/edit.vue": () => import("./edit-c60a3242.js"), "../app/views/tools/code/index.vue": () => import("./index-9888ac68.js"), "../app/views/tools/code/list.vue": () => import("./list-f3ae67f8.js"), "../app/views/tools/detection.vue": () => import("./detection-fdf8dadd.js"), "../app/views/tools/schedule.vue": () => import("./schedule-c70e24d3.js"), "../app/views/tools/schedule_log.vue": () => import("./schedule_log-0ab2a5f4.js"), "../app/views/tools/updatecache.vue": () => import("./updatecache-bc6a0cd2.js"), "../app/views/tools/upgrade_records.vue": () => import("./upgrade_records-2e64f7d6.js"), "../app/views/wxoplatform/setting.vue": () => import("./setting-9270a209.js"), "../app/views/wxoplatform/weapp_version.vue": () => import("./weapp_version-4d260ac8.js") }),
  .../* @__PURE__ */ Object.assign({ "../components/diy-link/index.vue": () => import("./index-5208c22c.js"), "../components/diy-page/index.vue": () => Promise.resolve().then(() => index$4), "../components/editor/index.vue": () => Promise.resolve().then(() => index), "../components/export-sure/index.vue": () => import("./index-9d41ce39.js"), "../components/heat-map/index.vue": () => import("./index-e700dbbe.js"), "../components/icon/index.vue": () => import("./index-9c1a7b4f.js"), "../components/map-selector/index.vue": () => Promise.resolve().then(() => index$2), "../components/markdown/index.vue": () => import("./index-a10bd47d.js"), "../components/popover-input/index.vue": () => import("./index-6c1714ed.js"), "../components/range-input/index.vue": () => import("./index-6f9975ac.js"), "../components/select-area/index.vue": () => import("./index-3413721a.js"), "../components/select-icon/index.vue": () => import("./index-5cd765b8.js"), "../components/spread-popup/index.vue": () => import("./index-b0ba426a.js"), "../components/upload-attachment/attachment.vue": () => import("./attachment-403a394c.js"), "../components/upload-attachment/index.vue": () => import("./index-7222265b.js"), "../components/upload-audio/index.vue": () => import("./index-d906999c.js"), "../components/upload-file/index.vue": () => import("./index-9d6777d8.js"), "../components/upload-image/index.vue": () => Promise.resolve().then(() => index$6), "../components/upload-video/index.vue": () => import("./index-746a8b71.js"), "../components/verifition/Verify.vue": () => import("./Verify-b38e1560.js"), "../components/verifition/Verify/VerifyPoints.vue": () => import("./VerifyPoints-9a0b9500.js"), "../components/verifition/Verify/VerifySlide.vue": () => import("./VerifySlide-2f2cec7a.js"), "../components/video-player/index.vue": () => import("./index-2ea3bff9.js") }),
  .../* @__PURE__ */ Object.assign({ "../layout/admin/components/aside/index.vue": () => import("./index-2a278f8c.js"), "../layout/admin/components/aside/menu-item.vue": () => import("./menu-item-c998fabb.js"), "../layout/admin/components/aside/side.vue": () => import("./side-75850197.js"), "../layout/admin/components/header/index.vue": () => import("./index-1e22fc5e.js"), "../layout/admin/components/header/layout-setting.vue": () => import("./layout-setting-f11002e6.js"), "../layout/admin/components/header/message.vue": () => import("./message-3633a5d2.js"), "../layout/admin/components/header/switch-lang.vue": () => import("./switch-lang-1264f566.js"), "../layout/admin/components/header/user-info.vue": () => import("./user-info-b278e340.js"), "../layout/admin/components/tabs.vue": () => import("./tabs-c52d49d1.js"), "../layout/admin/index.vue": () => import("./index-e30fcaa2.js"), "../layout/admin_simplicity/components/aside/index.vue": () => import("./index-df7ba095.js"), "../layout/admin_simplicity/components/aside/menu-item.vue": () => import("./menu-item-27f74bcc.js"), "../layout/admin_simplicity/components/aside/side.vue": () => import("./side-6e55827d.js"), "../layout/admin_simplicity/components/header/index.vue": () => import("./index-1cb46549.js"), "../layout/admin_simplicity/components/header/layout-setting.vue": () => import("./layout-setting-c02300e4.js"), "../layout/admin_simplicity/components/header/message.vue": () => import("./message-f9124da5.js"), "../layout/admin_simplicity/components/header/switch-lang.vue": () => import("./switch-lang-514c1acb.js"), "../layout/admin_simplicity/components/header/user-info.vue": () => import("./user-info-5e9c37c3.js"), "../layout/admin_simplicity/components/tabs.vue": () => import("./tabs-c4e14fa7.js"), "../layout/admin_simplicity/index.vue": () => import("./index-bc4bd733.js"), "../layout/bussiness/components/aside/index.vue": () => import("./index-7a63102e.js"), "../layout/bussiness/components/aside/menu-item.vue": () => import("./menu-item-b2a6ed4d.js"), "../layout/bussiness/components/aside/side.vue": () => import("./side-c07e8a34.js"), "../layout/bussiness/components/header/index.vue": () => import("./index-31ba6301.js"), "../layout/bussiness/components/header/layout-setting.vue": () => import("./layout-setting-876c623e.js"), "../layout/bussiness/components/header/switch-lang.vue": () => import("./switch-lang-c3fa63c7.js"), "../layout/bussiness/components/header/user-info.vue": () => import("./user-info-894c5a45.js"), "../layout/bussiness/components/tabs.vue": () => import("./tabs-3e649827.js"), "../layout/bussiness/index.vue": () => import("./index-327f00d0.js"), "../layout/darkside/components/aside/index.vue": () => import("./index-8111e6c9.js"), "../layout/darkside/components/aside/menu-item.vue": () => import("./menu-item-0ff7f8c3.js"), "../layout/darkside/components/aside/side.vue": () => import("./side-6c40d26b.js"), "../layout/darkside/components/header/index.vue": () => import("./index-526c100d.js"), "../layout/darkside/components/header/layout-setting.vue": () => import("./layout-setting-b505d065.js"), "../layout/darkside/components/header/switch-lang.vue": () => import("./switch-lang-321074db.js"), "../layout/darkside/components/header/user-info.vue": () => import("./user-info-e85e1915.js"), "../layout/darkside/components/tabs.vue": () => import("./tabs-424b7b11.js"), "../layout/darkside/index.vue": () => import("./index-e45e22bf.js"), "../layout/decorate/index.vue": () => Promise.resolve().then(() => index$8), "../layout/default/components/aside/index.vue": () => import("./index-f8d2ae32.js"), "../layout/default/components/aside/menu-item.vue": () => import("./menu-item-0df8cf39.js"), "../layout/default/components/aside/side.vue": () => import("./side-06381b28.js"), "../layout/default/components/header/index.vue": () => import("./index-01dcde48.js"), "../layout/default/components/header/layout-setting.vue": () => import("./layout-setting-21c25abd.js"), "../layout/default/components/header/switch-lang.vue": () => import("./switch-lang-fb1ea1ef.js"), "../layout/default/components/header/user-info.vue": () => import("./user-info-d47cbba4.js"), "../layout/default/components/tabs.vue": () => import("./tabs-91bb80d1.js"), "../layout/default/index.vue": () => import("./index-06e3cec2.js"), "../layout/index.vue": () => Promise.resolve().then(() => index$9), "../layout/lightside/components/aside/index.vue": () => import("./index-2844710f.js"), "../layout/lightside/components/aside/menu-item.vue": () => import("./menu-item-17e3d7de.js"), "../layout/lightside/components/aside/side.vue": () => import("./side-3aa7af98.js"), "../layout/lightside/components/header/index.vue": () => import("./index-66d58e03.js"), "../layout/lightside/components/header/layout-setting.vue": () => import("./layout-setting-4bad2b56.js"), "../layout/lightside/components/header/switch-lang.vue": () => import("./switch-lang-8fb3b479.js"), "../layout/lightside/components/header/user-info.vue": () => import("./user-info-9de845cd.js"), "../layout/lightside/components/tabs.vue": () => import("./tabs-9bbe0989.js"), "../layout/lightside/index.vue": () => import("./index-9f5b86a7.js"), "../layout/profession/components/aside/index.vue": () => import("./index-72e5dc1e.js"), "../layout/profession/components/aside/menu-item.vue": () => import("./menu-item-6c1d416f.js"), "../layout/profession/components/aside/side.vue": () => import("./side-c0054608.js"), "../layout/profession/components/header/index.vue": () => import("./index-a24822d1.js"), "../layout/profession/components/header/layout-setting.vue": () => import("./layout-setting-d4542f4d.js"), "../layout/profession/components/header/switch-lang.vue": () => import("./switch-lang-6395ef74.js"), "../layout/profession/components/header/user-info.vue": () => import("./user-info-d5ff63d3.js"), "../layout/profession/components/tabs.vue": () => import("./tabs-7fa63aa8.js"), "../layout/profession/index.vue": () => import("./index-0686132c.js"), "../layout/routine/components/aside/index.vue": () => import("./index-56c1f74f.js"), "../layout/routine/components/aside/menu-item.vue": () => import("./menu-item-bb811c41.js"), "../layout/routine/components/aside/side.vue": () => import("./side-c7e08286.js"), "../layout/routine/components/header/index.vue": () => import("./index-fdeef4a3.js"), "../layout/routine/components/header/layout-setting.vue": () => import("./layout-setting-4754162f.js"), "../layout/routine/components/header/switch-lang.vue": () => import("./switch-lang-d09af0dd.js"), "../layout/routine/components/header/user-info.vue": () => import("./user-info-ca03eb3a.js"), "../layout/routine/components/tabs.vue": () => import("./tabs-d39d168b.js"), "../layout/routine/index.vue": () => import("./index-c4221658.js") })
};
function normalizeComponentKey(r) {
  return r.replace(/^@\//, "").replace(/^\/src\//, "").replace(/^\.\.\//, "").replace(/\\/g, "/");
}
function findCoreModuleLoader(r) {
  const s = coreVueModules;
  if (s[r])
    return s[r];
  const i = normalizeComponentKey(r), a = Object.keys(s).find((c) => normalizeComponentKey(c) === i || normalizeComponentKey(c).endsWith(`/${i}`));
  return a ? s[a] : void 0;
}
function resolveAsyncComponent(r) {
  return defineAsyncComponent(async () => {
    const s = findCoreModuleLoader(r);
    return s ? (await s()).default : (await loadCoreVueModule(r)).default;
  });
}
const allAddonVueModules = /* @__PURE__ */ Object.assign({ "../addon/home_service/views/card/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-7ac972e3.js"), "../addon/home_service/views/card/components/goods-select-popup.vue": () => import("./goods-select-popup-1bbd42df.js"), "../addon/home_service/views/card/edit.vue": () => import("./edit-fcc89834.js"), "../addon/home_service/views/card/list.vue": () => import("./list-788e9d8a.js"), "../addon/home_service/views/diy/components/edit-homeService-badge-nav.vue": () => import("./edit-homeService-badge-nav-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-carousel-search.vue": () => import("./edit-homeService-carousel-search-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-many-goods-list.vue": () => import("./edit-homeService-many-goods-list-89d17ae1.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-member-panel.vue": () => import("./edit-homeService-member-panel-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-order-info.vue": () => import("./edit-homeService-order-info-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-pintuan.vue": () => import("./edit-homeService-pintuan-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-promo-banner.vue": () => import("./edit-homeService-promo-banner-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-rubik-cube.vue": () => import("./edit-homeService-rubik-cube-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeService-seckill.vue": () => import("./edit-homeService-seckill-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-banner.vue": () => import("./edit-homeServicemember-banner-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-card.vue": () => import("./edit-homeServicemember-card-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-cardList.vue": () => import("./edit-homeServicemember-cardList-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-guarantee.vue": () => import("./edit-homeServicemember-guarantee-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-info.vue": () => import("./edit-homeServicemember-info-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-lowCost.vue": () => import("./edit-homeServicemember-lowCost-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-panicBuying.vue": () => import("./edit-homeServicemember-panicBuying-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-settle.vue": () => import("./edit-homeServicemember-settle-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-subguarantee.vue": () => import("./edit-homeServicemember-subguarantee-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-technician-list-recommed.vue": () => import("./edit-homeServicemember-technician-list-recommed-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/edit-homeServicemember-technician-list.vue": () => import("./edit-homeServicemember-technician-list-9ffb527f.js").then((r) => r._), "../addon/home_service/views/diy/components/link-select-card.vue": () => import("./link-select-card-44d3e532.js").then((r) => r._), "../addon/home_service/views/diy/components/link-select-category.vue": () => import("./link-select-category-f868d043.js").then((r) => r._), "../addon/home_service/views/diy/components/link-select-goods.vue": () => import("./link-select-goods-a56ef886.js").then((r) => r._), "../addon/home_service/views/feedback/list.vue": () => import("./list-2c2b8751.js"), "../addon/home_service/views/finance/components/BankTransferDialog.vue": () => import("./BankTransferDialog-51ef43c6.js"), "../addon/home_service/views/finance/invoice.vue": () => import("./invoice-655f2c08.js"), "../addon/home_service/views/finance/store_detail.vue": () => import("./store_detail-655f2c08.js"), "../addon/home_service/views/finance/store_finance.vue": () => import("./store_finance-655f2c08.js"), "../addon/home_service/views/finance/technician_detail.vue": () => import("./technician_detail-655f2c08.js"), "../addon/home_service/views/finance/technician_finance.vue": () => import("./technician_finance-655f2c08.js"), "../addon/home_service/views/finance/withdrawal_review.vue": () => import("./withdrawal_review-655f2c08.js"), "../addon/home_service/views/goods/category.vue": () => import("./category-655f2c08.js"), "../addon/home_service/views/goods/category_config.vue": () => import("./category_config-4ceed3eb.js"), "../addon/home_service/views/goods/city.vue": () => import("./city-655f2c08.js"), "../addon/home_service/views/goods/components/card-select-popup.vue": () => import("./card-select-popup-c65cbf4a.js"), "../addon/home_service/views/goods/components/category-edit.vue": () => import("./category-edit-655f2c08.js"), "../addon/home_service/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-6a0ca7ec.js"), "../addon/home_service/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-3e1fd6d1.js"), "../addon/home_service/views/goods/components/guarantee-edit.vue": () => import("./guarantee-edit-655f2c08.js"), "../addon/home_service/views/goods/components/special-edit.vue": () => import("./special-edit-655f2c08.js"), "../addon/home_service/views/goods/edit.vue": () => import("./edit-9206e2a3.js"), "../addon/home_service/views/goods/guarantee.vue": () => import("./guarantee-655f2c08.js"), "../addon/home_service/views/goods/list.vue": () => import("./list-9439af69.js"), "../addon/home_service/views/goods/special.vue": () => import("./special-655f2c08.js"), "../addon/home_service/views/help/category.vue": () => import("./category-7ac972e3.js"), "../addon/home_service/views/help/components/edit-category.vue": () => import("./edit-category-655f2c08.js"), "../addon/home_service/views/help/edit.vue": () => import("./edit-688c98a8.js"), "../addon/home_service/views/help/list.vue": () => import("./list-1ad78c96.js"), "../addon/home_service/views/index.vue": () => import("./index-fad42df8.js"), "../addon/home_service/views/marketing/coupon/add.vue": () => import("./add-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/coupon-collection.vue": () => import("./coupon-collection-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/coupon-select-content.vue": () => import("./coupon-select-content-5f26f851.js"), "../addon/home_service/views/marketing/coupon/components/coupon-send-popop.vue": () => import("./coupon-send-popop-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/coupon-send-records.vue": () => import("./coupon-send-records-655f2c08.js"), "../addon/home_service/views/marketing/coupon/components/select-member.vue": () => import("./select-member-d4d11c63.js"), "../addon/home_service/views/marketing/coupon/edit.vue": () => import("./edit-655f2c08.js"), "../addon/home_service/views/marketing/coupon/list.vue": () => import("./list-6a0ca7ec.js"), "../addon/home_service/views/marketing/giftcard/list.vue": () => import("./list-655f2c08.js"), "../addon/home_service/views/marketing/insurance/config.vue": () => import("./config-655f2c08.js"), "../addon/home_service/views/marketing/lottery/list.vue": () => import("./list-8c10629e.js"), "../addon/home_service/views/marketing/pintuan/list.vue": () => import("./list-24ca72c5.js"), "../addon/home_service/views/marketing/seckill/list.vue": () => import("./list-7ac972e3.js"), "../addon/home_service/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-655f2c08.js"), "../addon/home_service/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-655f2c08.js"), "../addon/home_service/views/order/components/add-address.vue": () => import("./add-address-75f8826a.js"), "../addon/home_service/views/order/components/address-list.vue": () => import("./address-list-655f2c08.js"), "../addon/home_service/views/order/components/coupon-list.vue": () => import("./coupon-list-655f2c08.js"), "../addon/home_service/views/order/components/friend-pay.vue": () => import("./friend-pay-655f2c08.js"), "../addon/home_service/views/order/components/goods-limit.vue": () => import("./goods-limit-655f2c08.js"), "../addon/home_service/views/order/components/manjian-info.vue": () => import("./manjian-info-655f2c08.js"), "../addon/home_service/views/order/components/order-export-select.vue": () => import("./order-export-select-6a0ca7ec.js"), "../addon/home_service/views/order/components/pay.vue": () => import("./pay-72511c27.js"), "../addon/home_service/views/order/components/returnvisit.vue": () => import("./returnvisit-3c6c364f.js"), "../addon/home_service/views/order/components/select-goods.vue": () => import("./select-goods-655f2c08.js"), "../addon/home_service/views/order/components/select-member.vue": () => import("./select-member-655f2c08.js"), "../addon/home_service/views/order/components/select-orderlabel.vue": () => import("./select-orderlabel-a6e0cd2e.js"), "../addon/home_service/views/order/components/select-technician.vue": () => import("./select-technician-655f2c08.js"), "../addon/home_service/views/order/components/select-time.vue": () => import("./select-time-7d67a838.js"), "../addon/home_service/views/order/config.vue": () => import("./config-939b5be1.js"), "../addon/home_service/views/order/easy_select.vue": () => import("./easy_select-f527f147.js"), "../addon/home_service/views/order/easy_select_detail.vue": () => import("./easy_select_detail-bf896c17.js"), "../addon/home_service/views/order/evaluate.vue": () => import("./evaluate-c47b9a4e.js"), "../addon/home_service/views/order/evaluate_config.vue": () => import("./evaluate_config-0de93ee5.js"), "../addon/home_service/views/order/intent_config.vue": () => import("./intent_config-6a665843.js"), "../addon/home_service/views/order/lesson_order.vue": () => import("./lesson_order-655f2c08.js"), "../addon/home_service/views/order/lesson_order_confirm.vue": () => import("./lesson_order_confirm-655f2c08.js"), "../addon/home_service/views/order/order.vue": () => import("./order-a0b99560.js"), "../addon/home_service/views/order/order_detail.vue": () => import("./order_detail-1b0fb813.js"), "../addon/home_service/views/order/protection_settings.vue": () => import("./protection_settings-dc8a9a13.js"), "../addon/home_service/views/order/return_visit.vue": () => import("./return_visit-bb62ed87.js"), "../addon/home_service/views/order/tags.vue": () => import("./tags-08b37779.js"), "../addon/home_service/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/edit-goods-market-price.vue": () => import("./edit-goods-market-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/edit-goods-price.vue": () => import("./edit-goods-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-market-price.vue": () => import("./preview-goods-market-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-9ffb527f.js").then((r) => r._), "../addon/home_service/views/poster/components/preview-goods-price.vue": () => import("./preview-goods-price-9ffb527f.js").then((r) => r._), "../addon/home_service/views/refund/refund.vue": () => import("./refund-6f07f6c3.js"), "../addon/home_service/views/report/customer_report.vue": () => import("./customer_report-f391b5b2.js"), "../addon/home_service/views/report/financial_report.vue": () => import("./financial_report-ee560e2c.js"), "../addon/home_service/views/report/member_report.vue": () => import("./member_report-8dde1d24.js"), "../addon/home_service/views/report/store_report.vue": () => import("./store_report-98868e02.js"), "../addon/home_service/views/report/technician_report.vue": () => import("./technician_report-e89f0b2c.js"), "../addon/home_service/views/store/add.vue": () => import("./add-38fd065b.js"), "../addon/home_service/views/store/detail.vue": () => import("./detail-48709548.js"), "../addon/home_service/views/store/edit.vue": () => import("./edit-73419a33.js"), "../addon/home_service/views/store/examine.vue": () => import("./examine-6a0ca7ec.js"), "../addon/home_service/views/store/examine_edit.vue": () => import("./examine_edit-d206163d.js"), "../addon/home_service/views/store/list.vue": () => import("./list-b0ffb798.js"), "../addon/home_service/views/store/technician.vue": () => import("./technician-655f2c08.js"), "../addon/home_service/views/technician/cityfare.vue": () => import("./cityfare-655f2c08.js"), "../addon/home_service/views/technician/cityfare_config.vue": () => import("./cityfare_config-7b2299d7.js"), "../addon/home_service/views/technician/components/dynamicCollapseForm/dynamicCollapseForm.vue": () => import("./dynamicCollapseForm-f043770f.js"), "../addon/home_service/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-cbb9c4b4.js"), "../addon/home_service/views/technician/detail.vue": () => import("./detail-c71eb4b1.js"), "../addon/home_service/views/technician/edit.vue": () => import("./edit-e4bc2b8b.js"), "../addon/home_service/views/technician/examine.vue": () => import("./examine-655f2c08.js"), "../addon/home_service/views/technician/examine_edit.vue": () => import("./examine_edit-04ab6b6c.js"), "../addon/home_service/views/technician/level.vue": () => import("./level-655f2c08.js"), "../addon/home_service/views/technician/level_edit.vue": () => import("./level_edit-c63db693.js"), "../addon/home_service/views/technician/list.vue": () => import("./list-0d1d7738.js"), "../addon/o2o/views/config/reserve.vue": () => import("./reserve-655f2c08.js"), "../addon/o2o/views/diy/components/edit-o2o-goods-list.vue": () => import("./edit-o2o-goods-list-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-member-info.vue": () => import("./edit-o2o-member-info-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-order-info.vue": () => import("./edit-o2o-order-info-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-search.vue": () => import("./edit-o2o-search-9ffb527f.js").then((r) => r._), "../addon/o2o/views/diy/components/edit-o2o-technician.vue": () => import("./edit-o2o-technician-9ffb527f.js").then((r) => r._), "../addon/o2o/views/goods/category.vue": () => import("./category-6a0ca7ec.js"), "../addon/o2o/views/goods/components/category-edit.vue": () => import("./category-edit-6a0ca7ec.js"), "../addon/o2o/views/goods/components/category-select-content.vue": () => import("./category-select-content-655f2c08.js"), "../addon/o2o/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-655f2c08.js"), "../addon/o2o/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-9565f8b8.js"), "../addon/o2o/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-76bd5d37.js"), "../addon/o2o/views/goods/edit.vue": () => import("./edit-e36f92d2.js"), "../addon/o2o/views/goods/list.vue": () => import("./list-3f1aed28.js"), "../addon/o2o/views/index.vue": () => import("./index-3a390ba4.js"), "../addon/o2o/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-6a0ca7ec.js"), "../addon/o2o/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-6a0ca7ec.js"), "../addon/o2o/views/order/components/order-export-select.vue": () => import("./order-export-select-655f2c08.js"), "../addon/o2o/views/order/config.vue": () => import("./config-6a0ca7ec.js"), "../addon/o2o/views/order/order.vue": () => import("./order-b4d7a9f3.js"), "../addon/o2o/views/order/order_detail.vue": () => import("./order_detail-56cc545e.js"), "../addon/o2o/views/order/reserve.vue": () => import("./reserve-81019b32.js"), "../addon/o2o/views/poster/components/edit-o2o-goods-image.vue": () => import("./edit-o2o-goods-image-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/edit-o2o-goods-name.vue": () => import("./edit-o2o-goods-name-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/edit-o2o-goods-price.vue": () => import("./edit-o2o-goods-price-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/preview-o2o-goods-image.vue": () => import("./preview-o2o-goods-image-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/preview-o2o-goods-name.vue": () => import("./preview-o2o-goods-name-9ffb527f.js").then((r) => r._), "../addon/o2o/views/poster/components/preview-o2o-goods-price.vue": () => import("./preview-o2o-goods-price-9ffb527f.js").then((r) => r._), "../addon/o2o/views/refund/detail.vue": () => import("./detail-655f2c08.js"), "../addon/o2o/views/refund/refund.vue": () => import("./refund-655f2c08.js"), "../addon/o2o/views/site_index.vue": () => import("./site_index-655f2c08.js"), "../addon/o2o/views/technician/components/edit-position.vue": () => import("./edit-position-655f2c08.js"), "../addon/o2o/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-c795393f.js"), "../addon/o2o/views/technician/edit.vue": () => import("./edit-65974020.js"), "../addon/o2o/views/technician/list.vue": () => import("./list-16d80079.js"), "../addon/o2o/views/technician/position.vue": () => import("./position-655f2c08.js"), "../addon/recharge/views/order/components/recharge-detail.vue": () => import("./recharge-detail-655f2c08.js"), "../addon/recharge/views/order/detail.vue": () => import("./detail-7ac972e3.js"), "../addon/recharge/views/order/list.vue": () => import("./list-122e19c0.js"), "../addon/recharge/views/order/refund.vue": () => import("./refund-6a0ca7ec.js"), "../addon/recharge/views/package/components/detail-growth.vue": () => import("./detail-growth-5dd9e56e.js"), "../addon/recharge/views/package/components/detail-points.vue": () => import("./detail-points-61b4bd78.js"), "../addon/recharge/views/package/components/gift-growth.vue": () => import("./gift-growth-df22ac84.js"), "../addon/recharge/views/package/components/gift-points.vue": () => import("./gift-points-e3c8541c.js"), "../addon/recharge/views/package/components/package-gift.vue": () => import("./package-gift-655f2c08.js"), "../addon/recharge/views/package/config.vue": () => import("./config-189db545.js"), "../addon/recharge/views/package/detail.vue": () => import("./detail-6a0ca7ec.js"), "../addon/recharge/views/package/edit.vue": () => import("./edit-afba516b.js"), "../addon/recharge/views/package/list.vue": () => import("./list-7da0b282.js"), "../addon/tk_business/views/agent/agent.vue": () => import("./agent-8c954e5e.js"), "../addon/tk_business/views/agent/components/agent-edit.vue": () => import("./agent-edit-655f2c08.js"), "../addon/tk_business/views/agentlevel/agentlevel.vue": () => import("./agentlevel-8e272ded.js"), "../addon/tk_business/views/agentlevel/components/agentlevel-edit.vue": () => import("./agentlevel-edit-655f2c08.js"), "../addon/tk_business/views/components/sku.vue": () => import("./sku-7f9493d5.js"), "../addon/tk_business/views/config/index.vue": () => import("./index-655f2c08.js"), "../addon/tk_business/views/order/order.vue": () => import("./order-5be45570.js"), "../addon/tk_business/views/order/order_edit.vue": () => import("./order_edit-655f2c08.js"), "../addon/tk_business/views/package/components/package-edit.vue": () => import("./package-edit-655f2c08.js"), "../addon/tk_business/views/package/package.vue": () => import("./package-e1a47a34.js"), "../addon/tk_business/views/package/package_edit.vue": () => import("./package_edit-655f2c08.js"), "../addon/tk_business/views/packageagent/components/packageagent-edit.vue": () => import("./packageagent-edit-655f2c08.js"), "../addon/tk_business/views/packageagent/packageagent.vue": () => import("./packageagent-74fa0795.js"), "../addon/tk_business/views/platform/components/dianda.vue": () => import("./dianda-655f2c08.js"), "../addon/tk_business/views/platform/components/eweishop.vue": () => import("./eweishop-655f2c08.js"), "../addon/tk_business/views/platform/components/qdy.vue": () => import("./qdy-655f2c08.js"), "../addon/tk_business/views/platform/platform.vue": () => import("./platform-655f2c08.js"), "../addon/tk_business/views/project/project.vue": () => import("./project-b14cfb8d.js"), "../addon/tk_business/views/project/project_edit.vue": () => import("./project_edit-df967a0c.js"), "../addon/tk_business/views/projectcat/components/projectcat-edit.vue": () => import("./projectcat-edit-655f2c08.js"), "../addon/tk_business/views/projectcat/projectcat.vue": () => import("./projectcat-b7152628.js"), "../addon/tk_business/views/projectuser/components/projectuser-edit.vue": () => import("./projectuser-edit-655f2c08.js"), "../addon/tk_business/views/projectuser/projectuser.vue": () => import("./projectuser-598db313.js"), "../addon/tk_business/views/update/index.vue": () => import("./index-14f81ad5.js"), "../addon/tk_business/views/user/components/user-edit.vue": () => import("./user-edit-655f2c08.js"), "../addon/tk_business/views/user/user.vue": () => import("./user-3d6fee81.js") });
async function loadCoreVueModule(r) {
  const s = findCoreModuleLoader(r);
  if (s)
    return s();
  throw new Error(`Component not found: ${r}`);
}
const MainJS = "CLodopfuncs.js", URL_WS1 = ref("ws://localhost:{port}/" + MainJS), URL_WS2 = ref("ws://localhost:{port}/" + MainJS), URL_HTTP1 = ref("http://localhost:{port}/" + MainJS), URL_HTTP2 = ref("http://localhost:{port}/" + MainJS), URL_HTTP3 = ref("https://localhost.lodop.net:{port}/" + MainJS), CreatedOKLodopObject = ref(null), CLodopIsLocal = ref(null), LoadJsState = ref(""), initPort = (r) => {
  r || (r = {
    server_port1: 8e3,
    server_port2: 18e3,
    https_port: 8443
  }), URL_WS1.value = URL_WS1.value.replace("{port}", r.server_port1), URL_WS2.value = URL_WS2.value.replace("{port}", r.server_port2), URL_HTTP1.value = URL_HTTP1.value.replace("{port}", r.server_port1), URL_HTTP2.value = URL_HTTP2.value.replace("{port}", r.server_port2), URL_HTTP3.value = URL_HTTP2.value.replace("{port}", r.https_port);
}, needCLodop = () => {
  try {
    let r = navigator.userAgent;
    if (r.match(/Windows\sPhone/i) || r.match(/iPhone|iPod|iPad/i) || r.match(/Android/i) || r.match(/Edge\D?\d+/i))
      return !0;
    let s = r.match(/Trident\D?\d+/i), i = r.match(/MSIE\D?\d+/i), a = r.match(/OPR\D?\d+/i), c = r.match(/Firefox\D?\d+/i), u = r.match(/x64/i);
    if (!s && !i && u)
      return !0;
    if (c) {
      if (c = c[0].match(/\d+/), c[0] >= 41 || u)
        return !0;
    } else if (a) {
      if (a = a[0].match(/\d+/), a[0] >= 32)
        return !0;
    } else if (!s && !i) {
      let l = r.match(/Chrome\D?\d+/i);
      if (l && (l = l[0].match(/\d+/), l[0] >= 41))
        return !0;
    }
    return !1;
  } catch {
    return !0;
  }
};
function checkOrTryHttp() {
  if (window.getCLodop)
    return LoadJsState.value = "complete", !0;
  if (LoadJsState.value == "loadingB" || LoadJsState.value == "complete")
    return;
  LoadJsState.value = "loadingB";
  let r = document.head || document.getElementsByTagName("head")[0] || document.documentElement, s = document.createElement("script"), i = document.createElement("script"), a = document.createElement("script");
  s.src = URL_HTTP1.value, i.src = URL_HTTP2.value, a.src = URL_HTTP3.value, s.onload = i.onload = a.onload = i.onerror = a.onerror = function() {
    LoadJsState.value = "complete";
  }, s.onerror = function(c) {
    window.location.protocol !== "https:" ? r.insertBefore(i, r.firstChild) : r.insertBefore(a, r.firstChild);
  }, r.insertBefore(s, r.firstChild);
}
const loadCLodop = (paramas = null) => {
  if (needCLodop()) {
    initPort(paramas), CLodopIsLocal.value = !!(URL_WS1.value + URL_WS2.value).match(/\/\/localho|\/\/127.0.0./i), LoadJsState.value = "loadingA", !window.WebSocket && window.MozWebSocket && (window.WebSocket = window.MozWebSocket);
    try {
      let WSK1 = new WebSocket(URL_WS1.value);
      WSK1.onopen = function(r) {
        setTimeout(checkOrTryHttp, 200);
      }, WSK1.onmessage = function(e) {
        window.getCLodop || eval(e.data);
      }, WSK1.onerror = function(e) {
        let WSK2 = new WebSocket(URL_WS2.value);
        WSK2.onopen = function(r) {
          setTimeout(checkOrTryHttp, 200);
        }, WSK2.onmessage = function(e) {
          window.getCLodop || eval(e.data);
        }, WSK2.onerror = function(r) {
          checkOrTryHttp();
        };
      };
    } catch (r) {
      checkOrTryHttp();
    }
  }
}, getLodop = (r = null, s = null) => {
  let i = "<br>打印控件", a = i + "未安装!点击这里<a href='http://www.lodop.net/download.html' target='_blank' class='text-primary'>执行安装</a>", c = i + "需要升级!点击这里<a href='http://www.lodop.net/download.html' target='_blank' class='text-primary'>执行升级</a>", u = "<br>Web打印服务CLodop未安装启动，点击这里<a href='http://www.lodop.net/download.html' target='_blank' class='text-primary'>下载执行安装</a>", l = "<br>（若此前已安装过，可<a href='CLodop.protocol:setup' target='_blank' class='text-primary'>点这里直接再次启动</a>）", p = "<br>Web打印服务CLodop需升级!点击这里<a href='http://www.lodop.net/download.html' target='_blank' class='text-primary'>执行升级</a>", d = "<br>Web打印服务Lodop7", m = "点击这里<a href='http://www.lodop.net/download.html' target='_blank' class='text-primary'>下载安装</a>(下载后解压，点击lodop文件开始执行)", v = d + "未安装启动，" + m, f = d + "需升级，" + m, h = "，成功后请刷新本页面或重启浏览器。", w;
  try {
    let g = /MSIE/i.test(navigator.userAgent) || /Trident/i.test(navigator.userAgent), _ = /Linux/i.test(navigator.platform) && /x86/i.test(navigator.platform), y = /Linux/i.test(navigator.platform) && /aarch/i.test(navigator.platform);
    if (needCLodop() || _ || y) {
      try {
        w = window.getCLodop();
      } catch {
      }
      if (!w && LoadJsState.value !== "complete") {
        LoadJsState.value ? ElMessageBox.alert("网页还没下载完毕，请稍等一下再操作", "提示", { dangerouslyUseHTMLString: !0 }) : ElMessageBox.alert("未曾加载Lodop主JS文件，请先调用loadCLodop过程", "提示", { dangerouslyUseHTMLString: !0 });
        return;
      }
      let b;
      if (w)
        (_ || y) && w.CVERSION < "7.0.7.5" ? b = f : CLODOP.CVERSION < "6.5.9.8" && (b = p), b && ElMessageBox.alert(b + h, "提示", { dangerouslyUseHTMLString: !0 });
      else {
        _ || y ? b = v : b = u + (CLodopIsLocal.value ? l : ""), ElMessageBox.alert(b + h, "提示", { dangerouslyUseHTMLString: !0 });
        return;
      }
    } else {
      if (r || s ? g ? w = r : w = s : CreatedOKLodopObject.value ? w = CreatedOKLodopObject.value : (w = document.createElement("object"), w.setAttribute("width", 0), w.setAttribute("height", 0), w.setAttribute("style", "position:absolute;left:0px;top:-100px;width:0px;height:0px;"), g ? w.setAttribute("classid", "clsid:2105C259-1E0C-4534-8141-A753534CB4CA") : w.setAttribute("type", "application/x-print-lodop"), document.documentElement.appendChild(w), CreatedOKLodopObject.value = w), !w || !w.VERSION)
        return ElMessageBox.alert(a + h, "提示", { dangerouslyUseHTMLString: !0 }), w;
      w.VERSION < "6.2.2.6" && ElMessageBox.alert(c + h, "提示", { dangerouslyUseHTMLString: !0 });
    }
    return w;
  } catch (g) {
    ElMessage({
      message: "getLodop出错:" + g,
      type: "error",
      duration: 5e3
    });
  }
};
function getAliappConfig() {
  return request.get("aliapp/config");
}
function setAliappConfig(r) {
  return request.put("aliapp/config", r, { showSuccessMessage: !0 });
}
function getAliappStatic() {
  return request.get("aliapp/static");
}
function getAppConfig() {
  return request.get("channel/app/config");
}
function setAppConfig(r) {
  return request.put("channel/app/config", r, { showSuccessMessage: !0 });
}
function getVersionList$1(r) {
  return request.get("channel/app/version", { params: r });
}
function getVersionInfo$1(r) {
  return request.get(`channel/app/version/${r}`);
}
function getAppPlatform() {
  return request.get("channel/app/platfrom");
}
function addVersion$1(r) {
  return request.post("channel/app/version", r, { showSuccessMessage: !0 });
}
function editVersion$1(r) {
  return request.put(`channel/app/version/${r.id}`, r, { showSuccessMessage: !0 });
}
function deleteVersion$1(r) {
  return request.delete(`channel/app/version/${r.id}`);
}
function getBuildLog(r) {
  return request.get(`channel/app/build/log/${r}`);
}
function releaseVersion(r) {
  return request.put(`channel/app/version/${r}/release`, {}, { showSuccessMessage: !0 });
}
function generateSingCert(r) {
  return request.post("channel/app/generate_sing_cert", r, { showSuccessMessage: !0 });
}
const CLOUD_COMPILE_BASE_URL = location.protocol + "//go.site.niucloud.com";
function createCloudCompileRequest() {
  const r = axios$2.create({
    baseURL: CLOUD_COMPILE_BASE_URL,
    timeout: 0,
    headers: {
      lang: storage.get("lang") ?? "zh-cn"
    }
  });
  return r.interceptors.request.use(
    (s) => {
      const i = storage.get("token");
      return i && (s.headers.token = i), s;
    },
    (s) => Promise.reject(s)
  ), r.interceptors.response.use(
    (s) => s.data,
    (s) => Promise.reject(s)
  ), r;
}
const cloudCompileRequest = createCloudCompileRequest();
function cloudBuild() {
  return request.post("niucloud/build");
}
function getCloudBuildTask() {
  return request.get("niucloud/build");
}
function getCloudBuildLog() {
  return request.get("niucloud/build/log");
}
function clearCloudBuildTask() {
  return request.post("niucloud/build/clear", {}, { showErrorMessage: !1, showSuccessMessage: !1 });
}
function preBuildCheck() {
  return request.get("niucloud/build/check");
}
function getCloudBuildQueuePosition(r) {
  return cloudCompileRequest.get("/cloud/queue_position", { params: { task_id: r } });
}
function getCloudBuildSseUrl(r) {
  return `${CLOUD_COMPILE_BASE_URL}/cloud/sse?task_id=${r}`;
}
function getCloudCompileLocalUrl() {
  return request.get("niucloud/build/get_local_url");
}
function setCloudCompileLocalUrl(r) {
  return request.post("niucloud/build/set_local_url", { url: r });
}
function startServerDownload(r, s, i, a) {
  return request.post("niucloud/build/start_server_download", {
    task_id: r,
    download_url: s,
    authorize_code: i,
    timestamp: a
  });
}
function getSseBuildLog(r) {
  return request.get("niucloud/build/get_sse_build_log", { params: { task_id: r } });
}
function getDictList(r) {
  return request.get("dict/dict", { params: r });
}
function getDictInfo(r) {
  return request.get(`dict/dict/${r}`);
}
function addDict(r) {
  return request.post("dict/dict", r, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function addDictData(r) {
  return request.put(`dict/dict/${r.id}`, r, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function editDict(r) {
  return request.put(`dict/dict/${r.id}`, r, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function deleteDict(r) {
  return request.delete(`dict/dict/${r}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function setDictData(r, s) {
  return request.put(`dict/dictionary/${r}`, s, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function getDictAll() {
  return request.get("dict/all");
}
function useDictionary(r) {
  return request.get(`dict/dictionary/type/${r}`);
}
function getDiyPageList(r) {
  return request.get("diy/diy", { params: r });
}
function getDiyPageListByCarouselSearch(r) {
  return request.get("diy/carousel_search", { params: r });
}
function getDiyList(r) {
  return request.get("diy/list", { params: r });
}
function getDiyPageInfo(r) {
  return request.get(`diy/diy/${r}`);
}
function addDiyPage(r) {
  return request.post("diy/diy", r, { showSuccessMessage: !0 });
}
function editDiyPage(r) {
  return request.put(`diy/diy/${r.id}`, r, { showSuccessMessage: !0 });
}
function setUseDiyPage(r) {
  return request.put(`diy/use/${r.id}`, r, { showSuccessMessage: !0 });
}
function editDiyPageShare(r) {
  return request.put("diy/diy/share", r, { showSuccessMessage: !0 });
}
function deleteDiyPage(r) {
  return request.delete(`diy/diy/${r}`, { showSuccessMessage: !0 });
}
function initPage$1(r) {
  return request.get("diy/init", { params: r });
}
function getLink(r) {
  return request.get("diy/link", { params: r });
}
function getDiyBottomList(r) {
  return request.get("diy/bottom", { params: r });
}
function getDiyBottomConfig(r) {
  return request.get("diy/bottom/config", { params: r });
}
function setDiyBottomConfig(r) {
  return request.post("diy/bottom", r, { showSuccessMessage: !0 });
}
function getDiyTemplate$1(r) {
  return request.get("diy/template", { params: r });
}
function getDiyTemplatePages$1(r) {
  return request.get("diy/template/pages", { params: r });
}
function getDiyRouteList(r) {
  return request.get("diy/route", { params: r });
}
function getDiyRouteAppList() {
  return request.get("diy/route/apps");
}
function getDiyRouteInfo(r) {
  return request.get("diy/route/info", { params: r });
}
function editDiyRouteShare(r) {
  return request.put("diy/route/share", r, { showSuccessMessage: !0 });
}
function getDecoratePage(r) {
  return request.get("diy/decorate", { params: r });
}
function changeTemplate(r) {
  return request.put("diy/change", r, { showSuccessMessage: !0 });
}
function getApps$1(r) {
  return request.get("diy/apps");
}
function copyDiy$1(r) {
  return request.post("diy/copy", r, { showSuccessMessage: !0 });
}
function getPageLink(r) {
  return request.get("diy/page_link", { params: r });
}
function getDefaultTheme(r) {
  return request.get("diy/theme/color", { params: r });
}
function getDiyTheme(r) {
  return request.get("diy/theme", { params: r });
}
function addTheme(r) {
  return request.post("diy/theme/add", r);
}
function editTheme(r) {
  return request.put(`diy/theme/edit/${r.id}`, r, { showSuccessMessage: !0 });
}
function deleteTheme(r) {
  return request.delete(`diy/theme/delete/${r}`, { showSuccessMessage: !0 });
}
function setDiyTheme(r) {
  return request.post("diy/theme", r, { showSuccessMessage: !0 });
}
function getDiyFormPageList(r) {
  return request.get("diy/form", { params: r });
}
function getDiyFormList(r) {
  return request.get("diy/form/list", { params: r });
}
function getDiyFormSelectPageList(r) {
  return request.get("diy/form/select", { params: r });
}
function getDiyFormInfo(r) {
  return request.get(`diy/form/${r}`);
}
function addDiyForm(r) {
  return request.post("diy/form", r, { showSuccessMessage: !0 });
}
function editDiyForm(r) {
  return request.put(`diy/form/${r.form_id}`, r, { showSuccessMessage: !0 });
}
function editDiyFormShare(r) {
  return request.put("diy/form/share", r, { showSuccessMessage: !0 });
}
function deleteDiyForm(r) {
  return request.put("diy/form/delete", r, { showSuccessMessage: !0 });
}
function initPage(r) {
  return request.get("diy/form/init", { params: r });
}
function getDiyFormQrcode(r) {
  return request.get("diy/form/qrcode", { params: r });
}
function getDiyFormFieldsList(r) {
  return request.get("diy/form/fields/list", { params: r });
}
function getDiyFormFieldStat(r) {
  return request.get("diy/form/records/field/stat", { params: r });
}
function getDiyTemplate(r) {
  return request.get("diy/template", { params: r });
}
function getDiyTemplatePages(r) {
  return request.get("diy/form/template", { params: r });
}
function editFormStatus(r) {
  return request.put("diy/form/status", r, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function getApps(r) {
  return request.get("diy/apps");
}
function copyDiy(r) {
  return request.post("diy/form/copy", r, { showSuccessMessage: !0 });
}
function getFormType(r) {
  return request.get("diy/form/type");
}
function getFormWriteConfig(r) {
  return request.get(`diy/form/write/${r}`);
}
function editDiyFormWriteConfig(r) {
  return request.put("diy/form/write", r, { showSuccessMessage: !0 });
}
function getFormSubmitConfig(r) {
  return request.get(`diy/form/submit/${r}`);
}
function editDiyFormSubmitConfig(r) {
  return request.put("diy/form/submit", r, { showSuccessMessage: !0 });
}
function getFormRecords(r) {
  return request.get("diy/form/records", { params: r });
}
function getFormRecordsInfo(r) {
  return request.get(`diy/form/records/${r}`);
}
function deleteFormRecords(r) {
  return request.put("diy/form/records/delete", r, { showSuccessMessage: !0 });
}
function getFormRecordsMember(r) {
  return request.get("diy/form/records/member/stat", { params: r });
}
function copyForm(r) {
  return request.post("diy/form/copy", r, { showSuccessMessage: !0 });
}
function getH5Config() {
  return request.get("channel/h5/config");
}
function setH5Config(r) {
  return request.put("channel/h5/config", r, { showSuccessMessage: !0 });
}
function getHomeSite(r) {
  return request.get("home/site", { params: r });
}
function getSiteGroup() {
  return request.get("home/site/group");
}
function createSite(r) {
  return request.post("home/site/create", r);
}
function getMemberList(r) {
  return request.get("member/member", { params: r });
}
function getMemberInfo(r) {
  return request.get(`member/member/${r}`);
}
function getMemberNo() {
  return request.get("member/memberno");
}
function addMember(r) {
  return request.post("member/member", r, { showSuccessMessage: !0 });
}
function getRegisterType(r) {
  return request.get("member/registertype", r);
}
function getRegisterChannelType(r) {
  return request.get("member/register/channel", r);
}
function deleteMember(r) {
  return request.delete(`member/member/${r}`, { showSuccessMessage: !0 });
}
function getMemberLabelList(r) {
  return request.get("member/label", { params: r });
}
function getMemberLabelInfo(r) {
  return request.get(`member/label/${r}`);
}
function addMemberLabel(r) {
  return request.post("member/label", r, { showSuccessMessage: !0 });
}
function updateMemberLabel(r) {
  return request.put(`member/label/${r.label_id}`, r, { showSuccessMessage: !0 });
}
function deleteMemberLabel(r) {
  return request.delete(`member/label/${r}`, { showSuccessMessage: !0 });
}
function getMemberLabelAll() {
  return request.get("member/label/all");
}
function editMemberDetail(r) {
  return request.put(`member/member/modify/${r.member_id}/${r.field}`, r, { showSuccessMessage: !0 });
}
function memberBatchModify(r) {
  return request.post("member/member/batch_modify", r, { showSuccessMessage: !0 });
}
function getChangeTypeList(r) {
  return request.get(`member/account/change_type/${r}`);
}
function getPointList(r) {
  return request.get("member/account/point", { params: r });
}
function getGrowthList(r) {
  return request.get("member/account/growth", { params: r });
}
function getBalanceList(r) {
  return request.get("member/account/balance", { params: r });
}
function getMoneyList(r) {
  return request.get("member/account/money", { params: r });
}
function getCommissionList(r) {
  return request.get("member/account/commission", { params: r });
}
function adjustPoint(r) {
  return request.post("member/account/point", r, { showSuccessMessage: !0 });
}
function adjustBalance(r) {
  return request.post("member/account/balance", r, { showSuccessMessage: !0 });
}
function getLoginConfig() {
  return request.get("member/config/login");
}
function setLoginConfig(r) {
  return request.post("member/config/login", r, { showSuccessMessage: !0 });
}
function getMemberConfig() {
  return request.get("member/config/member");
}
function setMemberConfig(r) {
  return request.post("member/config/member", r, { showSuccessMessage: !0 });
}
function setGrowthRuleConfig(r) {
  return request.post("member/config/growth_rule", r, { showSuccessMessage: !0 });
}
function getGrowthRuleConfig() {
  return request.get("member/config/growth_rule");
}
function setPointRuleConfig(r) {
  return request.post("member/config/point_rule", r, { showSuccessMessage: !0 });
}
function getPointRuleConfig() {
  return request.get("member/config/point_rule");
}
function getTransfertype() {
  return request.get("member/cash_out/transfertype");
}
function getCommissionSum(r) {
  return request.get("member/account/sum_commission", { params: r });
}
function getPointSum(r) {
  return request.get("member/account/sum_point", { params: r });
}
function getBalanceSum(r) {
  return request.get("member/account/sum_balance", { params: r });
}
function getBalanceStatus() {
  return request.get("member/account/type");
}
function getAccountType$2(r) {
  return request.get(`member/account/change_type/${r.account_type}`);
}
function getCashOutConfig() {
  return request.get("member/config/cash_out");
}
function setCashOutConfig(r) {
  return request.post("member/config/cash_out", r, { showSuccessMessage: !0 });
}
function getCashOutList(r) {
  return request.get("member/cash_out", { params: r });
}
function getCashOutDetail(r) {
  return request.get(`member/cash_out/${r}`, {});
}
function memberAudit(r) {
  return request.put(`member/cash_out/audit/${r.id}/${r.action}`, r, { showSuccessMessage: !0 });
}
function memberCancel(r) {
  return request.put(`member/cash_out/cancel/${r.id}`, r, {
    showSuccessMessage: !0,
    showErrorMessage: !0
  });
}
function memberTransfer(r) {
  return request.put(`member/cash_out/transfer/${r.id}`, r, { showSuccessMessage: !0 });
}
function memberRemark(r) {
  return request.put(`member/cash_out/remark/${r.id}`, r, { showSuccessMessage: !0 });
}
function memberCheck(r) {
  return request.put(`member/cash_out/check/${r}`, {}, { showSuccessMessage: !0 });
}
function editMemberStatus(r) {
  return request.put(`member/setstatus/${r.status}`, r, { showSuccessMessage: !0 });
}
function getCashOutStatusList() {
  return request.get("member/cash_out/status");
}
function getCashOutStat() {
  return request.get("member/cash_out/stat");
}
function getBenefitsDict() {
  return request.get("member/dict/benefits");
}
function getGiftDict() {
  return request.get("member/dict/gift");
}
function getGrowthRuleDict() {
  return request.get("member/dict/growth_rule");
}
function getPointRuleDict() {
  return request.get("member/dict/point_rule");
}
function getMemberLevelPageList(r) {
  return request.get("member/level", { params: r });
}
function getMemberLevelInfo(r) {
  return request.get(`member/level/${r}`);
}
function addMemberLevel(r) {
  return request.post("member/level", r, { showSuccessMessage: !0 });
}
function updateMemberLevel(r) {
  return request.put(`member/level/${r.level_id}`, r, { showSuccessMessage: !0 });
}
function deleteMemberLevel(r) {
  return request.delete(`member/level/${r}`, { showSuccessMessage: !0 });
}
function getMemberLevelAll() {
  return request.get("member/level/all");
}
function getMemberBenefitsContent() {
  return request.post("member/benefits/content");
}
function getMemberGiftsContent(r) {
  return request.post("member/gifts/content", r);
}
function getSignConfig() {
  return request.get("member/sign/config");
}
function setSignConfig(r) {
  return request.put("member/sign/config", r, { showSuccessMessage: !0 });
}
function getMemberSignList(r) {
  return request.get("member/sign", { params: r });
}
function getMemberAddress(r) {
  return request.get("member/address", { params: r });
}
function addMemberAddress(r) {
  return request.post("member/address", r);
}
function editMemberAddress(r) {
  return request.put("member/address", r);
}
function getNoticeList(r) {
  return request.get("notice/notice", { params: r });
}
function getNoticeLog(r) {
  return request.get("notice/log", { params: r });
}
function getBindInfo() {
  return request.get("notice/bind/info");
}
function cancelBind(r) {
  return request.post("notice/bind/cancel", r);
}
function getWechatAuthUrl() {
  return request.get("notice/bind/wechat");
}
function getWeappAuthUrl$1() {
  return request.get("notice/bind/weapp");
}
function sendSms(r) {
  return request.post("notice/bind/sms/send", r, { showSuccessMessage: !0 });
}
function bindSms(r) {
  return request.post("notice/bind/sms/bind", r, { showSuccessMessage: !0 });
}
function getNoticeInfo(r) {
  return request.get(`notice/notice/${r}`);
}
function editNoticeStatus(r) {
  return request.post("notice/notice/editstatus", r, { showSuccessMessage: !0 });
}
function editNotice(r) {
  return request.post("notice/notice/edit", r, { showSuccessMessage: !0 });
}
function getSmsList() {
  return request.get("notice/notice/sms");
}
function getSmsInfo(r) {
  return request.get(`notice/notice/sms/${r}`);
}
function editSms(r) {
  return request.put(`notice/notice/sms/${r.sms_type}`, r, { showSuccessMessage: !0 });
}
function getSmsLog(r) {
  return request.get("notice/sms/log", { params: r });
}
function getAccountIsLogin() {
  return request.get("notice/niusms/config");
}
function loginAccount(r) {
  return request.post("notice/niusms/account/login", r, { showSuccessMessage: !0 });
}
function registerAccount(r) {
  return request.post("notice/niusms/account/register", r, { showSuccessMessage: !0 });
}
function getAccountInfo$2(r) {
  return request.get(`notice/niusms/account/info/${r}`);
}
function getTemplateList$2(r) {
  return request.get(`notice/niusms/template/list/${r.sms_type}/${r.username}`, {});
}
function getSignList(r, s) {
  return request.get(`notice/niusms/sign/list/${r}`, { params: s });
}
function addSign(r, s) {
  return request.post(`notice/niusms/sign/report/${r}`, s, { showSuccessMessage: !0 });
}
function deleteSign(r, s) {
  return request.post(`notice/niusms/sign/delete/${r}`, s, { showSuccessMessage: !0 });
}
function editAccount(r, s) {
  return request.post(`notice/niusms/account/edit/${r}`, s, { showSuccessMessage: !0 });
}
function getSmsSendList(r, s) {
  return request.get(`notice/niusms/account/send_list/${r}`, { params: s });
}
function getSmsOrdersList(r, s) {
  return request.get(`notice/niusms/order/list/${r}`, { params: s });
}
function getSmsPackagesList() {
  return request.get("notice/niusms/packages");
}
function getSmsCaptcha() {
  return request.get("notice/niusms/captcha");
}
function getsiteCaptcha() {
  return request.get("site/captcha/create");
}
function getSmsSend(r) {
  return request.post("notice/niusms/send", r, { showSuccessMessage: !0 });
}
function getSmsSignConfig() {
  return request.get("notice/niusms/sign/report/config");
}
function getTemplateReportConfig() {
  return request.get("notice/niusms/template/report/config");
}
function reportTemplate(r, s, i) {
  return request.post(`notice/niusms/template/report/${r}/${s}`, i, { showSuccessMessage: !0 });
}
function getreportTemplateInfo(r, s, i) {
  return request.get(`notice/niusms/template/info/${r}/${s}`, { params: i });
}
function smsOrderCreate(r, s) {
  return request.post(`notice/niusms/order/create/${r}`, s);
}
function getOrderPayInfo(r, s) {
  return request.get(`notice/niusms/order/pay/${r}`, { params: s });
}
function getOrderInfo(r, s) {
  return request.get(`notice/niusms/order/info/${r}`, { params: s });
}
function getOrderPayStatus(r, s) {
  return request.get(`notice/niusms/order/status/${r}`, { params: s });
}
function calculateOrderPay(r, s) {
  return request.post(`notice/niusms/order/calculate/${r}`, s);
}
function enableNiusms(r) {
  return request.put("notice/niusms/enable", r, { showSuccessMessage: !0 });
}
function templateSync(r, s) {
  return request.get(`notice/niusms/template/sync/${r}/${s}`);
}
function resetPassword(r, s) {
  return request.post(`notice/niusms/account/reset/password/${r}`, s, { showSuccessMessage: !0 });
}
function clearTemplate(r, s) {
  return request.delete(`notice/niusms/template/${r}/${s}`);
}
function getAccountList$1(r) {
  return request.get("pay/account", { params: r });
}
function getAccountInfo$1(r) {
  return request.get(`pay/account/${r}`);
}
function getAccountStat$1() {
  return request.get("pay/account/stat");
}
function getAccountType$1() {
  return request.get("pay/account/type");
}
function getPayRefundPages(r) {
  return request.get("pay/refund", { params: r });
}
function getPayRefundInfo(r) {
  return request.get(`pay/refund/${r}`);
}
function getRefundStatus() {
  return request.get("pay/refund/status");
}
function getRefundType() {
  return request.get("pay/refund/type");
}
function getRefundTransfer(r) {
  return request.post("pay/refund/transfer", r, { showSuccessMessage: !0 });
}
function getAllPayType() {
  return request.get("pay/type/all");
}
function getPayList() {
  return request.get("pay/type/list");
}
function pay(r) {
  return request.post("pay", r);
}
function getFriendsPay(r, s, i) {
  return request.get(`pay/friendspay/info/${r}/${s}/${i}`, { showErrorMessage: !1 });
}
function getTransferScene() {
  return request.get("pay/transfer_scene");
}
function setSceneId(r) {
  return request.post(`pay/transfer_scene/set_scene_id/${r.scene}`, r, { showSuccessMessage: !0 });
}
function setTradeScene(r) {
  return request.post(`pay/transfer_scene/set_trade_scene/${r.type}`, r);
}
function getPcConfig() {
  return request.get("channel/pc/config");
}
function setPcConfig(r) {
  return request.put("channel/pc/config", r, { showSuccessMessage: !0 });
}
function getUserInfo$2() {
  return request.get("auth/get");
}
function setUserInfo(r) {
  return request.put("auth/edit", r, { showSuccessMessage: !0 });
}
function getPosterPageList(r) {
  return request.get("sys/poster", { params: r });
}
function getPosterList(r) {
  return request.get("sys/poster/list", { params: r });
}
function getPosterInfo(r) {
  return request.get(`sys/poster/${r}`);
}
function addPoster(r) {
  return request.post("sys/poster", r, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function editPoster(r) {
  return request.put(`sys/poster/${r.id}`, r, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function deletePoster(r) {
  return request.delete(`sys/poster/${r}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function modifyPosterStatus(r) {
  return request.put("sys/poster/status", r, { showSuccessMessage: !0 });
}
function modifyPosterDefault(r) {
  return request.put("sys/poster/default", r, { showSuccessMessage: !0 });
}
function getPosterType(r) {
  return request.get("sys/poster/type", { params: r });
}
function getPosterTemplate(r) {
  return request.get("sys/poster/template", { params: r });
}
function initPoster(r) {
  return request.get("sys/poster/init", { params: r });
}
function getPreviewPoster(r) {
  return request.get("sys/poster/preview", { params: r });
}
function getPosterGenerate(r) {
  return request.get("sys/poster/generate", { params: r, showErrorMessage: !1 });
}
function checkImagick() {
  return request.get("sys/check_imagick", { showErrorMessage: !1 });
}
function getPrinterPageList(r) {
  return request.get("sys/printer", { params: r });
}
function getPrinterList(r) {
  return request.get("sys/printer/list", { params: r });
}
function getPrinterInfo(r) {
  return request.get(`sys/printer/${r}`);
}
function addPrinter(r) {
  return request.post("sys/printer", r, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function editPrinter(r) {
  return request.put(`sys/printer/${r.printer_id}`, r, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function modifyPrinterStatus(r) {
  return request.put("sys/printer/status", r, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function deletePrinter(r) {
  return request.delete(`sys/printer/${r}`, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function getPrinterTemplatePageList(r) {
  return request.get("sys/printer/template", { params: r });
}
function getPrinterTemplateList(r) {
  return request.get("sys/printer/template/list", { params: r });
}
function getPrinterTemplateInfo(r) {
  return request.get(`sys/printer/template/${r}`);
}
function addPrinterTemplate(r) {
  return request.post("sys/printer/template", r, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function editPrinterTemplate(r) {
  return request.put(`sys/printer/template/${r.template_id}`, r, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function deletePrinterTemplate(r) {
  return request.delete(`sys/printer/template/${r}`, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function getPrinterType(r) {
  return request.get("sys/printer/type", { params: r });
}
function getPrinterBrand(r) {
  return request.get("sys/printer/brand", { params: r });
}
function refreshPrinterToken(r) {
  return request.put(`sys/printer/refreshtoken/${r}`, {}, {
    showErrorMessage: !0,
    showSuccessMessage: !0
  });
}
function testPrint(r) {
  return request.put(`sys/printer/testprint/${r}`, {}, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function printTicket(r) {
  return request.post("sys/printer/printticket", r, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function getSiteList(r) {
  return request.get("site/site", { params: r });
}
function getSiteInfo(r) {
  return request.get(`site/site/${r}`);
}
function addSite(r) {
  return request.post("site/site", r, { showSuccessMessage: !0 });
}
function editSite(r) {
  return request.put(`site/site/${r.site_id}`, r, { showSuccessMessage: !0 });
}
function deleteSite(r) {
  return request.delete(`site/site/${r.site_id}?captcha_code=${r.captcha_code}&captcha_key=${r.captcha_key}`);
}
function closeSite(r) {
  return request.put(`site/closesite/${r.site_id}`, r, { showSuccessMessage: !0 });
}
function initSite(r) {
  return request.post("site/init", r, { showSuccessMessage: !0 });
}
function openSite(r) {
  return request.put(`site/opensite/${r.site_id}`, r, { showSuccessMessage: !0 });
}
function getStatusList() {
  return request.get("site/statuslist");
}
function getSiteAllowChange() {
  return request.get("site/allow_change");
}
function putSiteAllowChange(r) {
  return request.put("site/allow_change", r, { showSuccessMessage: !0 });
}
function getSiteGroupList(r) {
  return request.get("site/group", { params: r });
}
function getSiteGroupInfo(r) {
  return request.get(`site/group/${r}`);
}
function addSiteGroup(r) {
  return request.post("site/group", r, { showSuccessMessage: !0 });
}
function editSiteGroup(r) {
  return request.put(`site/group/${r.group_id}`, r, { showSuccessMessage: !0 });
}
function deleteSiteGroup(r) {
  return request.delete(`site/group/${r}`, { showSuccessMessage: !0 });
}
function getSiteGroupAll() {
  return request.get("site/group/all");
}
function getUserSiteGroupAll(r = {}) {
  return request.get("site/group/user", { params: r });
}
function getUserList$1(r) {
  return request.get("site/user", { params: r });
}
function getUserInfo$1(r) {
  return request.get(`site/user/${r}`);
}
function addUser$1(r) {
  return request.post("site/user", r, { showSuccessMessage: !0 });
}
function editUser$1(r) {
  return request.put(`site/user/${r.uid}`, r, { showSuccessMessage: !0 });
}
function lockUser(r) {
  return request.put(`site/user/lock/${r}`);
}
function unlockUser(r) {
  return request.put(`site/user/unlock/${r}`);
}
function deleteUser$1(r) {
  return request.delete(`site/user/${r}`);
}
function getLogList(r) {
  return request.get("site/log", { params: r });
}
function getLogInfo(r) {
  return request.get(`site/log/${r}`);
}
function logDestroy() {
  return request.delete("site/log/destroy");
}
function getAccountList(r) {
  return request.get("site/account", { params: r });
}
function getAccountInfo(r) {
  return request.get(`site/account/${r}`);
}
function getAccountStat() {
  return request.get("site/account/stat");
}
function getAccountType() {
  return request.get("site/account/type");
}
function getSiteAddons() {
  return request.get("site/addons");
}
function getShowApp() {
  return request.get("site/showCustomer");
}
function getShowSpecialMenu() {
  return request.get("site/special_menu");
}
function getStatInfo() {
  return request.get("stat/index");
}
function getSiteStatInfo() {
  return request.get("stat/siteindex");
}
function getAddonDevelop(r) {
  return request.get("addon_develop", { params: r });
}
function getAddontype() {
  return request.get("addontype");
}
function getAddonDevelopInfo(r) {
  return request.get(`addon_develop/${r}`);
}
function getAddonDevelopCheck(r) {
  return request.get(`addon_develop/check/${r}`);
}
function getAddonKeyBlackList() {
  return request.get("addon_develop/key/blacklist");
}
function addAddonDevelop(r, s) {
  return request.post(`addon_develop/${r}`, s);
}
function editAddonDevelop(r, s) {
  return request.put(`addon_develop/${r}`, s);
}
function deleteAddonDevelop(r) {
  return request.delete(`addon_develop/${r}`, { showSuccessMessage: !0 });
}
function addonDevelopBuild(r) {
  return request.post(`addon_develop/build/${r}`);
}
function addonDevelopDownload(r) {
  return request.post(`addon_develop/download/${r}`, {});
}
function getGenerateTableList(r) {
  return request.get("generator/generator", { params: r });
}
function getGenerateTableInfo(r) {
  return request.get(`generator/generator/${r}`);
}
function addGenerateTable(r) {
  return request.post("generator/generator", r, { showSuccessMessage: !0 });
}
function editGenerateTable(r) {
  return request.put(`generator/generator/${r.id}`, r, { showSuccessMessage: !0 });
}
function deleteGenerateTable(r) {
  return request.delete(`generator/generator/${r}`, { showSuccessMessage: !0 });
}
function generateCreate(r) {
  return request.post("generator/download", r);
}
function generatePreview(r) {
  return request.get(`generator/preview/${r}`);
}
function generateTable() {
  return request.get("generator/table");
}
function getSystem() {
  return request.get("sys/system");
}
function getGeneratorAllModel(r) {
  return request.get("generator/all_model", { params: r });
}
function getGeneratorTableColumn(r) {
  return request.get("generator/table_column", { params: r });
}
function generatorCheckFile(r) {
  return request.get("generator/check_file", { params: r });
}
function getGeneratorModelTableColumn(r) {
  return request.get("generator/model_table_column", { params: r });
}
function getUpgradeContent(r = "") {
  return request.get(r ? `upgrade/${r}` : "upgrade");
}
function getUpgradeTask() {
  return request.get("upgrade/task");
}
function upgradeAddon(r = "", s = {}) {
  return request.post(r ? `upgrade/${r}` : "upgrade", s);
}
function executeUpgrade() {
  return request.post("upgrade/execute", {}, { showErrorMessage: !1 });
}
function preUpgradeCheck(r = "") {
  return request.get(r ? `upgrade/check/${r}` : "upgrade/check");
}
function clearUpgradeTask() {
  return request.post("upgrade/clear");
}
function upgradeUserOperate(r) {
  return request.post(`upgrade/operate/${r}`);
}
function getUpgradeRecords(r) {
  return request.get("upgrade/records", { params: r });
}
function delUpgradeRecords(r) {
  return request.delete("upgrade/records", { params: r });
}
function getBackupRecords(r) {
  return request.get("backup/records", { params: r });
}
function modifyBackupRemark(r) {
  return request.put("backup/remark", r, { showSuccessMessage: !0 });
}
function checkDirExist(r) {
  return request.post("backup/check_dir", r);
}
function checkPermission(r) {
  return request.post("backup/check_permission", r);
}
function restoreUpgradeBackup(r) {
  return request.post("backup/restore", r);
}
function deleteRecords(r) {
  return request.post("backup/delete", r, { showSuccessMessage: !0 });
}
function manualBackup(r) {
  return request.post("backup/manual", r);
}
function performRecoveryTasks(r) {
  return request.get("backup/restore_task", r);
}
function performBackupTasks(r) {
  return request.get("backup/task", r);
}
function connectTest(r) {
  return request.post("niucloud/build/connect_test", r);
}
function setLocalUrl(r) {
  return request.post("niucloud/build/set_local_url", r);
}
function getLocalUrl(r) {
  return request.get("niucloud/build/get_local_url", r);
}
function getUserList(r) {
  return request.get("user/user", { params: r });
}
function getUserInfo(r) {
  return request.get(`user/user/${r}`);
}
function addUser(r) {
  return request.post("user/user", r, { showSuccessMessage: !0 });
}
function deleteUser(r) {
  return request.delete(`user/user/${r}`, { showSuccessMessage: !0 });
}
function editUser(r) {
  return request.put(`user/user/${r.uid}`, r, { showSuccessMessage: !0 });
}
function getAllUserList(r) {
  return request.get("user/user_all", { params: r });
}
function getUserListSelect(r) {
  return request.get("user/user_select", { params: r });
}
function checkUsernameIsExist(r) {
  return request.get("user/isexist", { params: { username: r } });
}
function getUserCreateSiteLimit(r) {
  return request.get(`user/user/create_site_limit/${r}`);
}
function getUserCreateSiteLimitInfo(r) {
  return request.get(`user/user/create_site_limit/info/${r}`);
}
function addUserCreateSiteLimit(r) {
  return request.post("user/user/create_site_limit", r, { showSuccessMessage: !0 });
}
function editUserCreateSiteLimit(r) {
  return request.put(`user/user/create_site_limit/${r.id}`, r, { showSuccessMessage: !0 });
}
function delUserCreateSiteLimit(r) {
  return request.delete(`user/user/create_site_limit/${r}`, { showSuccessMessage: !0 });
}
function getVerifyRecord(r) {
  return request.get("verify/verify/record", { params: r });
}
function getVerifyDetail(r) {
  return request.get(`verify/verify/${r}`);
}
function getVerifyDetailInfo(r) {
  return request.get(`verify/detail/${r}`);
}
function verify(r, s) {
  return request.post(`verify/verify/${r}`, s, { showSuccessMessage: !0 });
}
function getVerifierList(r) {
  return request.get("verify/verifier", { params: r });
}
function getVerifierSelect() {
  return request.get("verify/verifier/select");
}
function getVerifyTypeList() {
  return request.get("verify/verifier/type");
}
function addVerifier(r) {
  return request.post("verify/verifier", r, { showSuccessMessage: !0 });
}
function deleteVerifier(r) {
  return request.delete(`verify/verifier/${r}`, { showSuccessMessage: !0 });
}
function getVerifyInfo(r) {
  return request.get(`verify/verifier/${r}`);
}
function editVerifier(r) {
  return request.post(`verify/verifier/${r.id}`, r, { showSuccessMessage: !0 });
}
function getWeappConfig() {
  return request.get("weapp/config");
}
function getWeappAuthUrl() {
  return request.get("weapp/auth_url");
}
function setWeappConfig(r) {
  return request.put("weapp/config", r, { showSuccessMessage: !0 });
}
function getTemplateList$1() {
  return request.get("weapp/template");
}
function getBatchAcquisition$1(r) {
  return request.put("weapp/template/sync", r, { showSuccessMessage: !0 });
}
function setWeappVersion(r) {
  return request.post("weapp/version", r, { showSuccessMessage: !0 });
}
function getWeappPreview() {
  return request.get("weapp/preview");
}
function getWeappVersionList(r) {
  return request.get("weapp/version", { params: r });
}
function getWeappUploadLog(r) {
  return request.get(`weapp/upload/${r}`);
}
function fetchWeappUploadLog(r) {
  return request.get(`weapp/upload_log/${r}`);
}
function uploadVersion(r) {
  return request.put("applet/upload", r, { showSuccessMessage: !0 });
}
function addVersion(r) {
  return request.post("applet/version", r, { showSuccessMessage: !0 });
}
function getVersionList(r) {
  return request.get("applet/version", { params: r });
}
function getVersionInfo(r) {
  return request.get(`applet/version/${r}`);
}
function editVersion(r) {
  return request.put(`applet/version/${r.id}`, r, { showSuccessMessage: !0 });
}
function deleteVersion(r) {
  return request.delete(`applet/version/${r}`);
}
function getIsTradeManaged() {
  return request.get("weapp/delivery/getIsTradeManaged");
}
function setWeappDomain(r) {
  return request.put("weapp/domain", r, { showSuccessMessage: !0 });
}
function setWeappPrivacySetting(r) {
  return request.put("weapp/privacysetting", r, { showSuccessMessage: !0 });
}
function getWeappPrivacySetting() {
  return request.get("weapp/privacysetting");
}
function getWechatConfig() {
  return request.get("wechat/config");
}
function getWechatStatic() {
  return request.get("wechat/static");
}
function editWechatConfig(r) {
  return request.put("wechat/config", r, { showSuccessMessage: !0 });
}
function getWechatMenu() {
  return request.get("wechat/menu");
}
function editWechatMenu(r) {
  return request.put("wechat/menu", r, { showSuccessMessage: !0 });
}
function getTemplateList() {
  return request.get("wechat/template");
}
function getBatchAcquisition(r) {
  return request.put("wechat/template/sync", r, { showSuccessMessage: !0 });
}
function getKeywordsReplyList(r) {
  return request.get("wechat/reply/keywords", { params: r });
}
function editKeywordsReply(r) {
  return request.put(`wechat/reply/keywords/${r.id}`, r, { showSuccessMessage: !0 });
}
function addKeywordsReply(r) {
  return request.post("wechat/reply/keywords", r, { showSuccessMessage: !0 });
}
function getKeywordsReplyInfo(r) {
  return request.get(`wechat/reply/keywords/${r}`);
}
function delKeywordsReply(r) {
  return request.delete(`wechat/reply/keywords/${r}`, { showSuccessMessage: !0 });
}
function getDefaultReply() {
  return request.get("wechat/reply/default");
}
function setDefaultReply(r) {
  return request.put("wechat/reply/default", r, { showSuccessMessage: !0 });
}
function getSubscribeReply() {
  return request.get("wechat/reply/subscribe");
}
function setSubscribeReply(r) {
  return request.put("wechat/reply/subscribe", r, { showSuccessMessage: !0 });
}
function getMediaList(r) {
  return request.get("wechat/media", { params: r });
}
function syncNews() {
  return request.get("wechat/sync/news");
}
function getConfig() {
  return request.get("wxoplatform/config");
}
function getStatic() {
  return request.get("wxoplatform/static");
}
function editConfig(r) {
  return request.put("wxoplatform/config", r, { showSuccessMessage: !0 });
}
function getAuthorizationUrl() {
  return request.get("wxoplatform/authorizationUrl");
}
function getAuthorizationResult(r) {
  return request.get("wxoplatform/authorization", { params: r, showErrorMessage: !1 });
}
function weappCommit(r) {
  return request.post("wxoplatform/weapp/version/commit", r, { showSuccessMessage: !0 });
}
function getWeappCommitRecord(r) {
  return request.get("wxoplatform/weapp/commit", { params: r });
}
function getWeappLastCommitRecord() {
  return request.get("wxoplatform/weapp/commit/last");
}
function delVersion(r) {
  return request.delete(`wxoplatform/weapp/version/${r}`);
}
function siteWeappCommit() {
  return request.post("wxoplatform/site/weapp/commit", {}, { showSuccessMessage: !0 });
}
function getSiteGroupCommitRecord(r) {
  return request.get("wxoplatform/sitegroup/commit", { params: r });
}
function undoAudit(r) {
  return request.put("wxoplatform/undo/weappaudit", r, { showSuccessMessage: !0 });
}
function syncSiteWeapp(r) {
  return request.post("wxoplatform/async/siteweapp", r, { showSuccessMessage: !0 });
}
function getAuthRecord(r) {
  return request.get("wxoplatform/authorization/record", { params: r });
}
function cancelAuthorization(r) {
  return request.post("wxoplatform/authorization/cancel", r, { showSuccessMessage: !0 });
}
/**!
 * Sortable 1.15.0
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
function ownKeys(r, s) {
  var i = Object.keys(r);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(r);
    s && (a = a.filter(function(c) {
      return Object.getOwnPropertyDescriptor(r, c).enumerable;
    })), i.push.apply(i, a);
  }
  return i;
}
function _objectSpread2(r) {
  for (var s = 1; s < arguments.length; s++) {
    var i = arguments[s] != null ? arguments[s] : {};
    s % 2 ? ownKeys(Object(i), !0).forEach(function(a) {
      _defineProperty(r, a, i[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(i)) : ownKeys(Object(i)).forEach(function(a) {
      Object.defineProperty(r, a, Object.getOwnPropertyDescriptor(i, a));
    });
  }
  return r;
}
function _typeof(r) {
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? _typeof = function(s) {
    return typeof s;
  } : _typeof = function(s) {
    return s && typeof Symbol == "function" && s.constructor === Symbol && s !== Symbol.prototype ? "symbol" : typeof s;
  }, _typeof(r);
}
function _defineProperty(r, s, i) {
  return s in r ? Object.defineProperty(r, s, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : r[s] = i, r;
}
function _extends() {
  return _extends = Object.assign || function(r) {
    for (var s = 1; s < arguments.length; s++) {
      var i = arguments[s];
      for (var a in i)
        Object.prototype.hasOwnProperty.call(i, a) && (r[a] = i[a]);
    }
    return r;
  }, _extends.apply(this, arguments);
}
function _objectWithoutPropertiesLoose(r, s) {
  if (r == null)
    return {};
  var i = {}, a = Object.keys(r), c, u;
  for (u = 0; u < a.length; u++)
    c = a[u], !(s.indexOf(c) >= 0) && (i[c] = r[c]);
  return i;
}
function _objectWithoutProperties(r, s) {
  if (r == null)
    return {};
  var i = _objectWithoutPropertiesLoose(r, s), a, c;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(r);
    for (c = 0; c < u.length; c++)
      a = u[c], !(s.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(r, a) && (i[a] = r[a]);
  }
  return i;
}
function _toConsumableArray(r) {
  return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _arrayWithoutHoles(r) {
  if (Array.isArray(r))
    return _arrayLikeToArray(r);
}
function _iterableToArray(r) {
  if (typeof Symbol < "u" && r[Symbol.iterator] != null || r["@@iterator"] != null)
    return Array.from(r);
}
function _unsupportedIterableToArray(r, s) {
  if (r) {
    if (typeof r == "string")
      return _arrayLikeToArray(r, s);
    var i = Object.prototype.toString.call(r).slice(8, -1);
    if (i === "Object" && r.constructor && (i = r.constructor.name), i === "Map" || i === "Set")
      return Array.from(r);
    if (i === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))
      return _arrayLikeToArray(r, s);
  }
}
function _arrayLikeToArray(r, s) {
  (s == null || s > r.length) && (s = r.length);
  for (var i = 0, a = new Array(s); i < s; i++)
    a[i] = r[i];
  return a;
}
function _nonIterableSpread() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
var version$1 = "1.15.0";
function userAgent(r) {
  if (typeof window < "u" && window.navigator)
    return !!/* @__PURE__ */ navigator.userAgent.match(r);
}
var IE11OrLess = userAgent(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), Edge = userAgent(/Edge/i), FireFox = userAgent(/firefox/i), Safari = userAgent(/safari/i) && !userAgent(/chrome/i) && !userAgent(/android/i), IOS = userAgent(/iP(ad|od|hone)/i), ChromeForAndroid = userAgent(/chrome/i) && userAgent(/android/i), captureMode = {
  capture: !1,
  passive: !1
};
function on(r, s, i) {
  r.addEventListener(s, i, !IE11OrLess && captureMode);
}
function off(r, s, i) {
  r.removeEventListener(s, i, !IE11OrLess && captureMode);
}
function matches(r, s) {
  if (s) {
    if (s[0] === ">" && (s = s.substring(1)), r)
      try {
        if (r.matches)
          return r.matches(s);
        if (r.msMatchesSelector)
          return r.msMatchesSelector(s);
        if (r.webkitMatchesSelector)
          return r.webkitMatchesSelector(s);
      } catch {
        return !1;
      }
    return !1;
  }
}
function getParentOrHost(r) {
  return r.host && r !== document && r.host.nodeType ? r.host : r.parentNode;
}
function closest(r, s, i, a) {
  if (r) {
    i = i || document;
    do {
      if (s != null && (s[0] === ">" ? r.parentNode === i && matches(r, s) : matches(r, s)) || a && r === i)
        return r;
      if (r === i)
        break;
    } while (r = getParentOrHost(r));
  }
  return null;
}
var R_SPACE = /\s+/g;
function toggleClass(r, s, i) {
  if (r && s)
    if (r.classList)
      r.classList[i ? "add" : "remove"](s);
    else {
      var a = (" " + r.className + " ").replace(R_SPACE, " ").replace(" " + s + " ", " ");
      r.className = (a + (i ? " " + s : "")).replace(R_SPACE, " ");
    }
}
function css(r, s, i) {
  var a = r && r.style;
  if (a) {
    if (i === void 0)
      return document.defaultView && document.defaultView.getComputedStyle ? i = document.defaultView.getComputedStyle(r, "") : r.currentStyle && (i = r.currentStyle), s === void 0 ? i : i[s];
    !(s in a) && s.indexOf("webkit") === -1 && (s = "-webkit-" + s), a[s] = i + (typeof i == "string" ? "" : "px");
  }
}
function matrix(r, s) {
  var i = "";
  if (typeof r == "string")
    i = r;
  else
    do {
      var a = css(r, "transform");
      a && a !== "none" && (i = a + " " + i);
    } while (!s && (r = r.parentNode));
  var c = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
  return c && new c(i);
}
function find(r, s, i) {
  if (r) {
    var a = r.getElementsByTagName(s), c = 0, u = a.length;
    if (i)
      for (; c < u; c++)
        i(a[c], c);
    return a;
  }
  return [];
}
function getWindowScrollingElement() {
  var r = document.scrollingElement;
  return r || document.documentElement;
}
function getRect(r, s, i, a, c) {
  if (!(!r.getBoundingClientRect && r !== window)) {
    var u, l, p, d, m, v, f;
    if (r !== window && r.parentNode && r !== getWindowScrollingElement() ? (u = r.getBoundingClientRect(), l = u.top, p = u.left, d = u.bottom, m = u.right, v = u.height, f = u.width) : (l = 0, p = 0, d = window.innerHeight, m = window.innerWidth, v = window.innerHeight, f = window.innerWidth), (s || i) && r !== window && (c = c || r.parentNode, !IE11OrLess))
      do
        if (c && c.getBoundingClientRect && (css(c, "transform") !== "none" || i && css(c, "position") !== "static")) {
          var h = c.getBoundingClientRect();
          l -= h.top + parseInt(css(c, "border-top-width")), p -= h.left + parseInt(css(c, "border-left-width")), d = l + u.height, m = p + u.width;
          break;
        }
      while (c = c.parentNode);
    if (a && r !== window) {
      var w = matrix(c || r), g = w && w.a, _ = w && w.d;
      w && (l /= _, p /= g, f /= g, v /= _, d = l + v, m = p + f);
    }
    return {
      top: l,
      left: p,
      bottom: d,
      right: m,
      width: f,
      height: v
    };
  }
}
function isScrolledPast(r, s, i) {
  for (var a = getParentAutoScrollElement(r, !0), c = getRect(r)[s]; a; ) {
    var u = getRect(a)[i], l = void 0;
    if (i === "top" || i === "left" ? l = c >= u : l = c <= u, !l)
      return a;
    if (a === getWindowScrollingElement())
      break;
    a = getParentAutoScrollElement(a, !1);
  }
  return !1;
}
function getChild(r, s, i, a) {
  for (var c = 0, u = 0, l = r.children; u < l.length; ) {
    if (l[u].style.display !== "none" && l[u] !== Sortable.ghost && (a || l[u] !== Sortable.dragged) && closest(l[u], i.draggable, r, !1)) {
      if (c === s)
        return l[u];
      c++;
    }
    u++;
  }
  return null;
}
function lastChild(r, s) {
  for (var i = r.lastElementChild; i && (i === Sortable.ghost || css(i, "display") === "none" || s && !matches(i, s)); )
    i = i.previousElementSibling;
  return i || null;
}
function index$7(r, s) {
  var i = 0;
  if (!r || !r.parentNode)
    return -1;
  for (; r = r.previousElementSibling; )
    r.nodeName.toUpperCase() !== "TEMPLATE" && r !== Sortable.clone && (!s || matches(r, s)) && i++;
  return i;
}
function getRelativeScrollOffset(r) {
  var s = 0, i = 0, a = getWindowScrollingElement();
  if (r)
    do {
      var c = matrix(r), u = c.a, l = c.d;
      s += r.scrollLeft * u, i += r.scrollTop * l;
    } while (r !== a && (r = r.parentNode));
  return [s, i];
}
function indexOfObject(r, s) {
  for (var i in r)
    if (r.hasOwnProperty(i)) {
      for (var a in s)
        if (s.hasOwnProperty(a) && s[a] === r[i][a])
          return Number(i);
    }
  return -1;
}
function getParentAutoScrollElement(r, s) {
  if (!r || !r.getBoundingClientRect)
    return getWindowScrollingElement();
  var i = r, a = !1;
  do
    if (i.clientWidth < i.scrollWidth || i.clientHeight < i.scrollHeight) {
      var c = css(i);
      if (i.clientWidth < i.scrollWidth && (c.overflowX == "auto" || c.overflowX == "scroll") || i.clientHeight < i.scrollHeight && (c.overflowY == "auto" || c.overflowY == "scroll")) {
        if (!i.getBoundingClientRect || i === document.body)
          return getWindowScrollingElement();
        if (a || s)
          return i;
        a = !0;
      }
    }
  while (i = i.parentNode);
  return getWindowScrollingElement();
}
function extend(r, s) {
  if (r && s)
    for (var i in s)
      s.hasOwnProperty(i) && (r[i] = s[i]);
  return r;
}
function isRectEqual(r, s) {
  return Math.round(r.top) === Math.round(s.top) && Math.round(r.left) === Math.round(s.left) && Math.round(r.height) === Math.round(s.height) && Math.round(r.width) === Math.round(s.width);
}
var _throttleTimeout;
function throttle(r, s) {
  return function() {
    if (!_throttleTimeout) {
      var i = arguments, a = this;
      i.length === 1 ? r.call(a, i[0]) : r.apply(a, i), _throttleTimeout = setTimeout(function() {
        _throttleTimeout = void 0;
      }, s);
    }
  };
}
function cancelThrottle() {
  clearTimeout(_throttleTimeout), _throttleTimeout = void 0;
}
function scrollBy(r, s, i) {
  r.scrollLeft += s, r.scrollTop += i;
}
function clone(r) {
  var s = window.Polymer, i = window.jQuery || window.Zepto;
  return s && s.dom ? s.dom(r).cloneNode(!0) : i ? i(r).clone(!0)[0] : r.cloneNode(!0);
}
function setRect(r, s) {
  css(r, "position", "absolute"), css(r, "top", s.top), css(r, "left", s.left), css(r, "width", s.width), css(r, "height", s.height);
}
function unsetRect(r) {
  css(r, "position", ""), css(r, "top", ""), css(r, "left", ""), css(r, "width", ""), css(r, "height", "");
}
var expando = "Sortable" + new Date().getTime();
function AnimationStateManager() {
  var r = [], s;
  return {
    captureAnimationState: function() {
      if (r = [], !!this.options.animation) {
        var a = [].slice.call(this.el.children);
        a.forEach(function(c) {
          if (!(css(c, "display") === "none" || c === Sortable.ghost)) {
            r.push({
              target: c,
              rect: getRect(c)
            });
            var u = _objectSpread2({}, r[r.length - 1].rect);
            if (c.thisAnimationDuration) {
              var l = matrix(c, !0);
              l && (u.top -= l.f, u.left -= l.e);
            }
            c.fromRect = u;
          }
        });
      }
    },
    addAnimationState: function(a) {
      r.push(a);
    },
    removeAnimationState: function(a) {
      r.splice(indexOfObject(r, {
        target: a
      }), 1);
    },
    animateAll: function(a) {
      var c = this;
      if (!this.options.animation) {
        clearTimeout(s), typeof a == "function" && a();
        return;
      }
      var u = !1, l = 0;
      r.forEach(function(p) {
        var d = 0, m = p.target, v = m.fromRect, f = getRect(m), h = m.prevFromRect, w = m.prevToRect, g = p.rect, _ = matrix(m, !0);
        _ && (f.top -= _.f, f.left -= _.e), m.toRect = f, m.thisAnimationDuration && isRectEqual(h, f) && !isRectEqual(v, f) && // Make sure animatingRect is on line between toRect & fromRect
        (g.top - f.top) / (g.left - f.left) === (v.top - f.top) / (v.left - f.left) && (d = calculateRealTime(g, h, w, c.options)), isRectEqual(f, v) || (m.prevFromRect = v, m.prevToRect = f, d || (d = c.options.animation), c.animate(m, g, f, d)), d && (u = !0, l = Math.max(l, d), clearTimeout(m.animationResetTimer), m.animationResetTimer = setTimeout(function() {
          m.animationTime = 0, m.prevFromRect = null, m.fromRect = null, m.prevToRect = null, m.thisAnimationDuration = null;
        }, d), m.thisAnimationDuration = d);
      }), clearTimeout(s), u ? s = setTimeout(function() {
        typeof a == "function" && a();
      }, l) : typeof a == "function" && a(), r = [];
    },
    animate: function(a, c, u, l) {
      if (l) {
        css(a, "transition", ""), css(a, "transform", "");
        var p = matrix(this.el), d = p && p.a, m = p && p.d, v = (c.left - u.left) / (d || 1), f = (c.top - u.top) / (m || 1);
        a.animatingX = !!v, a.animatingY = !!f, css(a, "transform", "translate3d(" + v + "px," + f + "px,0)"), this.forRepaintDummy = repaint(a), css(a, "transition", "transform " + l + "ms" + (this.options.easing ? " " + this.options.easing : "")), css(a, "transform", "translate3d(0,0,0)"), typeof a.animated == "number" && clearTimeout(a.animated), a.animated = setTimeout(function() {
          css(a, "transition", ""), css(a, "transform", ""), a.animated = !1, a.animatingX = !1, a.animatingY = !1;
        }, l);
      }
    }
  };
}
function repaint(r) {
  return r.offsetWidth;
}
function calculateRealTime(r, s, i, a) {
  return Math.sqrt(Math.pow(s.top - r.top, 2) + Math.pow(s.left - r.left, 2)) / Math.sqrt(Math.pow(s.top - i.top, 2) + Math.pow(s.left - i.left, 2)) * a.animation;
}
var plugins = [], defaults = {
  initializeByDefault: !0
}, PluginManager = {
  mount: function r(s) {
    for (var i in defaults)
      defaults.hasOwnProperty(i) && !(i in s) && (s[i] = defaults[i]);
    plugins.forEach(function(a) {
      if (a.pluginName === s.pluginName)
        throw "Sortable: Cannot mount plugin ".concat(s.pluginName, " more than once");
    }), plugins.push(s);
  },
  pluginEvent: function r(s, i, a) {
    var c = this;
    this.eventCanceled = !1, a.cancel = function() {
      c.eventCanceled = !0;
    };
    var u = s + "Global";
    plugins.forEach(function(l) {
      i[l.pluginName] && (i[l.pluginName][u] && i[l.pluginName][u](_objectSpread2({
        sortable: i
      }, a)), i.options[l.pluginName] && i[l.pluginName][s] && i[l.pluginName][s](_objectSpread2({
        sortable: i
      }, a)));
    });
  },
  initializePlugins: function r(s, i, a, c) {
    plugins.forEach(function(p) {
      var d = p.pluginName;
      if (!(!s.options[d] && !p.initializeByDefault)) {
        var m = new p(s, i, s.options);
        m.sortable = s, m.options = s.options, s[d] = m, _extends(a, m.defaults);
      }
    });
    for (var u in s.options)
      if (s.options.hasOwnProperty(u)) {
        var l = this.modifyOption(s, u, s.options[u]);
        typeof l < "u" && (s.options[u] = l);
      }
  },
  getEventProperties: function r(s, i) {
    var a = {};
    return plugins.forEach(function(c) {
      typeof c.eventProperties == "function" && _extends(a, c.eventProperties.call(i[c.pluginName], s));
    }), a;
  },
  modifyOption: function r(s, i, a) {
    var c;
    return plugins.forEach(function(u) {
      s[u.pluginName] && u.optionListeners && typeof u.optionListeners[i] == "function" && (c = u.optionListeners[i].call(s[u.pluginName], a));
    }), c;
  }
};
function dispatchEvent(r) {
  var s = r.sortable, i = r.rootEl, a = r.name, c = r.targetEl, u = r.cloneEl, l = r.toEl, p = r.fromEl, d = r.oldIndex, m = r.newIndex, v = r.oldDraggableIndex, f = r.newDraggableIndex, h = r.originalEvent, w = r.putSortable, g = r.extraEventProperties;
  if (s = s || i && i[expando], !!s) {
    var _, y = s.options, b = "on" + a.charAt(0).toUpperCase() + a.substr(1);
    window.CustomEvent && !IE11OrLess && !Edge ? _ = new CustomEvent(a, {
      bubbles: !0,
      cancelable: !0
    }) : (_ = document.createEvent("Event"), _.initEvent(a, !0, !0)), _.to = l || i, _.from = p || i, _.item = c || i, _.clone = u, _.oldIndex = d, _.newIndex = m, _.oldDraggableIndex = v, _.newDraggableIndex = f, _.originalEvent = h, _.pullMode = w ? w.lastPutMode : void 0;
    var S = _objectSpread2(_objectSpread2({}, g), PluginManager.getEventProperties(a, s));
    for (var P in S)
      _[P] = S[P];
    i && i.dispatchEvent(_), y[b] && y[b].call(s, _);
  }
}
var _excluded = ["evt"], pluginEvent = function r(s, i) {
  var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, c = a.evt, u = _objectWithoutProperties(a, _excluded);
  PluginManager.pluginEvent.bind(Sortable)(s, i, _objectSpread2({
    dragEl,
    parentEl,
    ghostEl,
    rootEl,
    nextEl,
    lastDownEl,
    cloneEl,
    cloneHidden,
    dragStarted: moved,
    putSortable,
    activeSortable: Sortable.active,
    originalEvent: c,
    oldIndex,
    oldDraggableIndex,
    newIndex,
    newDraggableIndex,
    hideGhostForTarget: _hideGhostForTarget,
    unhideGhostForTarget: _unhideGhostForTarget,
    cloneNowHidden: function() {
      cloneHidden = !0;
    },
    cloneNowShown: function() {
      cloneHidden = !1;
    },
    dispatchSortableEvent: function(p) {
      _dispatchEvent({
        sortable: i,
        name: p,
        originalEvent: c
      });
    }
  }, u));
};
function _dispatchEvent(r) {
  dispatchEvent(_objectSpread2({
    putSortable,
    cloneEl,
    targetEl: dragEl,
    rootEl,
    oldIndex,
    oldDraggableIndex,
    newIndex,
    newDraggableIndex
  }, r));
}
var dragEl, parentEl, ghostEl, rootEl, nextEl, lastDownEl, cloneEl, cloneHidden, oldIndex, newIndex, oldDraggableIndex, newDraggableIndex, activeGroup, putSortable, awaitingDragStarted = !1, ignoreNextClick = !1, sortables = [], tapEvt, touchEvt, lastDx, lastDy, tapDistanceLeft, tapDistanceTop, moved, lastTarget, lastDirection, pastFirstInvertThresh = !1, isCircumstantialInvert = !1, targetMoveDistance, ghostRelativeParent, ghostRelativeParentInitialScroll = [], _silent = !1, savedInputChecked = [], documentExists = typeof document < "u", PositionGhostAbsolutely = IOS, CSSFloatProperty = Edge || IE11OrLess ? "cssFloat" : "float", supportDraggable = documentExists && !ChromeForAndroid && !IOS && "draggable" in document.createElement("div"), supportCssPointerEvents = function() {
  if (documentExists) {
    if (IE11OrLess)
      return !1;
    var r = document.createElement("x");
    return r.style.cssText = "pointer-events:auto", r.style.pointerEvents === "auto";
  }
}(), _detectDirection = function r(s, i) {
  var a = css(s), c = parseInt(a.width) - parseInt(a.paddingLeft) - parseInt(a.paddingRight) - parseInt(a.borderLeftWidth) - parseInt(a.borderRightWidth), u = getChild(s, 0, i), l = getChild(s, 1, i), p = u && css(u), d = l && css(l), m = p && parseInt(p.marginLeft) + parseInt(p.marginRight) + getRect(u).width, v = d && parseInt(d.marginLeft) + parseInt(d.marginRight) + getRect(l).width;
  if (a.display === "flex")
    return a.flexDirection === "column" || a.flexDirection === "column-reverse" ? "vertical" : "horizontal";
  if (a.display === "grid")
    return a.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
  if (u && p.float && p.float !== "none") {
    var f = p.float === "left" ? "left" : "right";
    return l && (d.clear === "both" || d.clear === f) ? "vertical" : "horizontal";
  }
  return u && (p.display === "block" || p.display === "flex" || p.display === "table" || p.display === "grid" || m >= c && a[CSSFloatProperty] === "none" || l && a[CSSFloatProperty] === "none" && m + v > c) ? "vertical" : "horizontal";
}, _dragElInRowColumn = function r(s, i, a) {
  var c = a ? s.left : s.top, u = a ? s.right : s.bottom, l = a ? s.width : s.height, p = a ? i.left : i.top, d = a ? i.right : i.bottom, m = a ? i.width : i.height;
  return c === p || u === d || c + l / 2 === p + m / 2;
}, _detectNearestEmptySortable = function r(s, i) {
  var a;
  return sortables.some(function(c) {
    var u = c[expando].options.emptyInsertThreshold;
    if (!(!u || lastChild(c))) {
      var l = getRect(c), p = s >= l.left - u && s <= l.right + u, d = i >= l.top - u && i <= l.bottom + u;
      if (p && d)
        return a = c;
    }
  }), a;
}, _prepareGroup = function r(s) {
  function i(u, l) {
    return function(p, d, m, v) {
      var f = p.options.group.name && d.options.group.name && p.options.group.name === d.options.group.name;
      if (u == null && (l || f))
        return !0;
      if (u == null || u === !1)
        return !1;
      if (l && u === "clone")
        return u;
      if (typeof u == "function")
        return i(u(p, d, m, v), l)(p, d, m, v);
      var h = (l ? p : d).options.group.name;
      return u === !0 || typeof u == "string" && u === h || u.join && u.indexOf(h) > -1;
    };
  }
  var a = {}, c = s.group;
  (!c || _typeof(c) != "object") && (c = {
    name: c
  }), a.name = c.name, a.checkPull = i(c.pull, !0), a.checkPut = i(c.put), a.revertClone = c.revertClone, s.group = a;
}, _hideGhostForTarget = function r() {
  !supportCssPointerEvents && ghostEl && css(ghostEl, "display", "none");
}, _unhideGhostForTarget = function r() {
  !supportCssPointerEvents && ghostEl && css(ghostEl, "display", "");
};
documentExists && !ChromeForAndroid && document.addEventListener("click", function(r) {
  if (ignoreNextClick)
    return r.preventDefault(), r.stopPropagation && r.stopPropagation(), r.stopImmediatePropagation && r.stopImmediatePropagation(), ignoreNextClick = !1, !1;
}, !0);
var nearestEmptyInsertDetectEvent = function r(s) {
  if (dragEl) {
    s = s.touches ? s.touches[0] : s;
    var i = _detectNearestEmptySortable(s.clientX, s.clientY);
    if (i) {
      var a = {};
      for (var c in s)
        s.hasOwnProperty(c) && (a[c] = s[c]);
      a.target = a.rootEl = i, a.preventDefault = void 0, a.stopPropagation = void 0, i[expando]._onDragOver(a);
    }
  }
}, _checkOutsideTargetEl = function r(s) {
  dragEl && dragEl.parentNode[expando]._isOutsideThisEl(s.target);
};
function Sortable(r, s) {
  if (!(r && r.nodeType && r.nodeType === 1))
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(r));
  this.el = r, this.options = s = _extends({}, s), r[expando] = this;
  var i = {
    group: null,
    sort: !0,
    disabled: !1,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(r.nodeName) ? ">li" : ">*",
    swapThreshold: 1,
    // percentage; 0 <= x <= 1
    invertSwap: !1,
    // invert always
    invertedSwapThreshold: null,
    // will be set to same as swapThreshold if default
    removeCloneOnHide: !0,
    direction: function() {
      return _detectDirection(r, this.options);
    },
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    ignore: "a, img",
    filter: null,
    preventOnFilter: !0,
    animation: 0,
    easing: null,
    setData: function(l, p) {
      l.setData("Text", p.textContent);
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
    supportPointer: Sortable.supportPointer !== !1 && "PointerEvent" in window && !Safari,
    emptyInsertThreshold: 5
  };
  PluginManager.initializePlugins(this, r, i);
  for (var a in i)
    !(a in s) && (s[a] = i[a]);
  _prepareGroup(s);
  for (var c in this)
    c.charAt(0) === "_" && typeof this[c] == "function" && (this[c] = this[c].bind(this));
  this.nativeDraggable = s.forceFallback ? !1 : supportDraggable, this.nativeDraggable && (this.options.touchStartThreshold = 1), s.supportPointer ? on(r, "pointerdown", this._onTapStart) : (on(r, "mousedown", this._onTapStart), on(r, "touchstart", this._onTapStart)), this.nativeDraggable && (on(r, "dragover", this), on(r, "dragenter", this)), sortables.push(this.el), s.store && s.store.get && this.sort(s.store.get(this) || []), _extends(this, AnimationStateManager());
}
Sortable.prototype = /** @lends Sortable.prototype */
{
  constructor: Sortable,
  _isOutsideThisEl: function r(s) {
    !this.el.contains(s) && s !== this.el && (lastTarget = null);
  },
  _getDirection: function r(s, i) {
    return typeof this.options.direction == "function" ? this.options.direction.call(this, s, i, dragEl) : this.options.direction;
  },
  _onTapStart: function r(s) {
    if (s.cancelable) {
      var i = this, a = this.el, c = this.options, u = c.preventOnFilter, l = s.type, p = s.touches && s.touches[0] || s.pointerType && s.pointerType === "touch" && s, d = (p || s).target, m = s.target.shadowRoot && (s.path && s.path[0] || s.composedPath && s.composedPath()[0]) || d, v = c.filter;
      if (_saveInputCheckedState(a), !dragEl && !(/mousedown|pointerdown/.test(l) && s.button !== 0 || c.disabled) && !m.isContentEditable && !(!this.nativeDraggable && Safari && d && d.tagName.toUpperCase() === "SELECT") && (d = closest(d, c.draggable, a, !1), !(d && d.animated) && lastDownEl !== d)) {
        if (oldIndex = index$7(d), oldDraggableIndex = index$7(d, c.draggable), typeof v == "function") {
          if (v.call(this, s, d, this)) {
            _dispatchEvent({
              sortable: i,
              rootEl: m,
              name: "filter",
              targetEl: d,
              toEl: a,
              fromEl: a
            }), pluginEvent("filter", i, {
              evt: s
            }), u && s.cancelable && s.preventDefault();
            return;
          }
        } else if (v && (v = v.split(",").some(function(f) {
          if (f = closest(m, f.trim(), a, !1), f)
            return _dispatchEvent({
              sortable: i,
              rootEl: f,
              name: "filter",
              targetEl: d,
              fromEl: a,
              toEl: a
            }), pluginEvent("filter", i, {
              evt: s
            }), !0;
        }), v)) {
          u && s.cancelable && s.preventDefault();
          return;
        }
        c.handle && !closest(m, c.handle, a, !1) || this._prepareDragStart(s, p, d);
      }
    }
  },
  _prepareDragStart: function r(s, i, a) {
    var c = this, u = c.el, l = c.options, p = u.ownerDocument, d;
    if (a && !dragEl && a.parentNode === u) {
      var m = getRect(a);
      if (rootEl = u, dragEl = a, parentEl = dragEl.parentNode, nextEl = dragEl.nextSibling, lastDownEl = a, activeGroup = l.group, Sortable.dragged = dragEl, tapEvt = {
        target: dragEl,
        clientX: (i || s).clientX,
        clientY: (i || s).clientY
      }, tapDistanceLeft = tapEvt.clientX - m.left, tapDistanceTop = tapEvt.clientY - m.top, this._lastX = (i || s).clientX, this._lastY = (i || s).clientY, dragEl.style["will-change"] = "all", d = function() {
        if (pluginEvent("delayEnded", c, {
          evt: s
        }), Sortable.eventCanceled) {
          c._onDrop();
          return;
        }
        c._disableDelayedDragEvents(), !FireFox && c.nativeDraggable && (dragEl.draggable = !0), c._triggerDragStart(s, i), _dispatchEvent({
          sortable: c,
          name: "choose",
          originalEvent: s
        }), toggleClass(dragEl, l.chosenClass, !0);
      }, l.ignore.split(",").forEach(function(v) {
        find(dragEl, v.trim(), _disableDraggable);
      }), on(p, "dragover", nearestEmptyInsertDetectEvent), on(p, "mousemove", nearestEmptyInsertDetectEvent), on(p, "touchmove", nearestEmptyInsertDetectEvent), on(p, "mouseup", c._onDrop), on(p, "touchend", c._onDrop), on(p, "touchcancel", c._onDrop), FireFox && this.nativeDraggable && (this.options.touchStartThreshold = 4, dragEl.draggable = !0), pluginEvent("delayStart", this, {
        evt: s
      }), l.delay && (!l.delayOnTouchOnly || i) && (!this.nativeDraggable || !(Edge || IE11OrLess))) {
        if (Sortable.eventCanceled) {
          this._onDrop();
          return;
        }
        on(p, "mouseup", c._disableDelayedDrag), on(p, "touchend", c._disableDelayedDrag), on(p, "touchcancel", c._disableDelayedDrag), on(p, "mousemove", c._delayedDragTouchMoveHandler), on(p, "touchmove", c._delayedDragTouchMoveHandler), l.supportPointer && on(p, "pointermove", c._delayedDragTouchMoveHandler), c._dragStartTimer = setTimeout(d, l.delay);
      } else
        d();
    }
  },
  _delayedDragTouchMoveHandler: function r(s) {
    var i = s.touches ? s.touches[0] : s;
    Math.max(Math.abs(i.clientX - this._lastX), Math.abs(i.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
  },
  _disableDelayedDrag: function r() {
    dragEl && _disableDraggable(dragEl), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function r() {
    var s = this.el.ownerDocument;
    off(s, "mouseup", this._disableDelayedDrag), off(s, "touchend", this._disableDelayedDrag), off(s, "touchcancel", this._disableDelayedDrag), off(s, "mousemove", this._delayedDragTouchMoveHandler), off(s, "touchmove", this._delayedDragTouchMoveHandler), off(s, "pointermove", this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function r(s, i) {
    i = i || s.pointerType == "touch" && s, !this.nativeDraggable || i ? this.options.supportPointer ? on(document, "pointermove", this._onTouchMove) : i ? on(document, "touchmove", this._onTouchMove) : on(document, "mousemove", this._onTouchMove) : (on(dragEl, "dragend", this), on(rootEl, "dragstart", this._onDragStart));
    try {
      document.selection ? _nextTick(function() {
        document.selection.empty();
      }) : window.getSelection().removeAllRanges();
    } catch {
    }
  },
  _dragStarted: function r(s, i) {
    if (awaitingDragStarted = !1, rootEl && dragEl) {
      pluginEvent("dragStarted", this, {
        evt: i
      }), this.nativeDraggable && on(document, "dragover", _checkOutsideTargetEl);
      var a = this.options;
      !s && toggleClass(dragEl, a.dragClass, !1), toggleClass(dragEl, a.ghostClass, !0), Sortable.active = this, s && this._appendGhost(), _dispatchEvent({
        sortable: this,
        name: "start",
        originalEvent: i
      });
    } else
      this._nulling();
  },
  _emulateDragOver: function r() {
    if (touchEvt) {
      this._lastX = touchEvt.clientX, this._lastY = touchEvt.clientY, _hideGhostForTarget();
      for (var s = document.elementFromPoint(touchEvt.clientX, touchEvt.clientY), i = s; s && s.shadowRoot && (s = s.shadowRoot.elementFromPoint(touchEvt.clientX, touchEvt.clientY), s !== i); )
        i = s;
      if (dragEl.parentNode[expando]._isOutsideThisEl(s), i)
        do {
          if (i[expando]) {
            var a = void 0;
            if (a = i[expando]._onDragOver({
              clientX: touchEvt.clientX,
              clientY: touchEvt.clientY,
              target: s,
              rootEl: i
            }), a && !this.options.dragoverBubble)
              break;
          }
          s = i;
        } while (i = i.parentNode);
      _unhideGhostForTarget();
    }
  },
  _onTouchMove: function r(s) {
    if (tapEvt) {
      var i = this.options, a = i.fallbackTolerance, c = i.fallbackOffset, u = s.touches ? s.touches[0] : s, l = ghostEl && matrix(ghostEl, !0), p = ghostEl && l && l.a, d = ghostEl && l && l.d, m = PositionGhostAbsolutely && ghostRelativeParent && getRelativeScrollOffset(ghostRelativeParent), v = (u.clientX - tapEvt.clientX + c.x) / (p || 1) + (m ? m[0] - ghostRelativeParentInitialScroll[0] : 0) / (p || 1), f = (u.clientY - tapEvt.clientY + c.y) / (d || 1) + (m ? m[1] - ghostRelativeParentInitialScroll[1] : 0) / (d || 1);
      if (!Sortable.active && !awaitingDragStarted) {
        if (a && Math.max(Math.abs(u.clientX - this._lastX), Math.abs(u.clientY - this._lastY)) < a)
          return;
        this._onDragStart(s, !0);
      }
      if (ghostEl) {
        l ? (l.e += v - (lastDx || 0), l.f += f - (lastDy || 0)) : l = {
          a: 1,
          b: 0,
          c: 0,
          d: 1,
          e: v,
          f
        };
        var h = "matrix(".concat(l.a, ",").concat(l.b, ",").concat(l.c, ",").concat(l.d, ",").concat(l.e, ",").concat(l.f, ")");
        css(ghostEl, "webkitTransform", h), css(ghostEl, "mozTransform", h), css(ghostEl, "msTransform", h), css(ghostEl, "transform", h), lastDx = v, lastDy = f, touchEvt = u;
      }
      s.cancelable && s.preventDefault();
    }
  },
  _appendGhost: function r() {
    if (!ghostEl) {
      var s = this.options.fallbackOnBody ? document.body : rootEl, i = getRect(dragEl, !0, PositionGhostAbsolutely, !0, s), a = this.options;
      if (PositionGhostAbsolutely) {
        for (ghostRelativeParent = s; css(ghostRelativeParent, "position") === "static" && css(ghostRelativeParent, "transform") === "none" && ghostRelativeParent !== document; )
          ghostRelativeParent = ghostRelativeParent.parentNode;
        ghostRelativeParent !== document.body && ghostRelativeParent !== document.documentElement ? (ghostRelativeParent === document && (ghostRelativeParent = getWindowScrollingElement()), i.top += ghostRelativeParent.scrollTop, i.left += ghostRelativeParent.scrollLeft) : ghostRelativeParent = getWindowScrollingElement(), ghostRelativeParentInitialScroll = getRelativeScrollOffset(ghostRelativeParent);
      }
      ghostEl = dragEl.cloneNode(!0), toggleClass(ghostEl, a.ghostClass, !1), toggleClass(ghostEl, a.fallbackClass, !0), toggleClass(ghostEl, a.dragClass, !0), css(ghostEl, "transition", ""), css(ghostEl, "transform", ""), css(ghostEl, "box-sizing", "border-box"), css(ghostEl, "margin", 0), css(ghostEl, "top", i.top), css(ghostEl, "left", i.left), css(ghostEl, "width", i.width), css(ghostEl, "height", i.height), css(ghostEl, "opacity", "0.8"), css(ghostEl, "position", PositionGhostAbsolutely ? "absolute" : "fixed"), css(ghostEl, "zIndex", "100000"), css(ghostEl, "pointerEvents", "none"), Sortable.ghost = ghostEl, s.appendChild(ghostEl), css(ghostEl, "transform-origin", tapDistanceLeft / parseInt(ghostEl.style.width) * 100 + "% " + tapDistanceTop / parseInt(ghostEl.style.height) * 100 + "%");
    }
  },
  _onDragStart: function r(s, i) {
    var a = this, c = s.dataTransfer, u = a.options;
    if (pluginEvent("dragStart", this, {
      evt: s
    }), Sortable.eventCanceled) {
      this._onDrop();
      return;
    }
    pluginEvent("setupClone", this), Sortable.eventCanceled || (cloneEl = clone(dragEl), cloneEl.removeAttribute("id"), cloneEl.draggable = !1, cloneEl.style["will-change"] = "", this._hideClone(), toggleClass(cloneEl, this.options.chosenClass, !1), Sortable.clone = cloneEl), a.cloneId = _nextTick(function() {
      pluginEvent("clone", a), !Sortable.eventCanceled && (a.options.removeCloneOnHide || rootEl.insertBefore(cloneEl, dragEl), a._hideClone(), _dispatchEvent({
        sortable: a,
        name: "clone"
      }));
    }), !i && toggleClass(dragEl, u.dragClass, !0), i ? (ignoreNextClick = !0, a._loopId = setInterval(a._emulateDragOver, 50)) : (off(document, "mouseup", a._onDrop), off(document, "touchend", a._onDrop), off(document, "touchcancel", a._onDrop), c && (c.effectAllowed = "move", u.setData && u.setData.call(a, c, dragEl)), on(document, "drop", a), css(dragEl, "transform", "translateZ(0)")), awaitingDragStarted = !0, a._dragStartId = _nextTick(a._dragStarted.bind(a, i, s)), on(document, "selectstart", a), moved = !0, Safari && css(document.body, "user-select", "none");
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function r(s) {
    var i = this.el, a = s.target, c, u, l, p = this.options, d = p.group, m = Sortable.active, v = activeGroup === d, f = p.sort, h = putSortable || m, w, g = this, _ = !1;
    if (_silent)
      return;
    function y(R, F) {
      pluginEvent(R, g, _objectSpread2({
        evt: s,
        isOwner: v,
        axis: w ? "vertical" : "horizontal",
        revert: l,
        dragRect: c,
        targetRect: u,
        canSort: f,
        fromSortable: h,
        target: a,
        completed: S,
        onMove: function(V, G) {
          return _onMove(rootEl, i, dragEl, c, V, getRect(V), s, G);
        },
        changed: P
      }, F));
    }
    function b() {
      y("dragOverAnimationCapture"), g.captureAnimationState(), g !== h && h.captureAnimationState();
    }
    function S(R) {
      return y("dragOverCompleted", {
        insertion: R
      }), R && (v ? m._hideClone() : m._showClone(g), g !== h && (toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : m.options.ghostClass, !1), toggleClass(dragEl, p.ghostClass, !0)), putSortable !== g && g !== Sortable.active ? putSortable = g : g === Sortable.active && putSortable && (putSortable = null), h === g && (g._ignoreWhileAnimating = a), g.animateAll(function() {
        y("dragOverAnimationComplete"), g._ignoreWhileAnimating = null;
      }), g !== h && (h.animateAll(), h._ignoreWhileAnimating = null)), (a === dragEl && !dragEl.animated || a === i && !a.animated) && (lastTarget = null), !p.dragoverBubble && !s.rootEl && a !== document && (dragEl.parentNode[expando]._isOutsideThisEl(s.target), !R && nearestEmptyInsertDetectEvent(s)), !p.dragoverBubble && s.stopPropagation && s.stopPropagation(), _ = !0;
    }
    function P() {
      newIndex = index$7(dragEl), newDraggableIndex = index$7(dragEl, p.draggable), _dispatchEvent({
        sortable: g,
        name: "change",
        toEl: i,
        newIndex,
        newDraggableIndex,
        originalEvent: s
      });
    }
    if (s.preventDefault !== void 0 && s.cancelable && s.preventDefault(), a = closest(a, p.draggable, i, !0), y("dragOver"), Sortable.eventCanceled)
      return _;
    if (dragEl.contains(s.target) || a.animated && a.animatingX && a.animatingY || g._ignoreWhileAnimating === a)
      return S(!1);
    if (ignoreNextClick = !1, m && !p.disabled && (v ? f || (l = parentEl !== rootEl) : putSortable === this || (this.lastPutMode = activeGroup.checkPull(this, m, dragEl, s)) && d.checkPut(this, m, dragEl, s))) {
      if (w = this._getDirection(s, a) === "vertical", c = getRect(dragEl), y("dragOverValid"), Sortable.eventCanceled)
        return _;
      if (l)
        return parentEl = rootEl, b(), this._hideClone(), y("revert"), Sortable.eventCanceled || (nextEl ? rootEl.insertBefore(dragEl, nextEl) : rootEl.appendChild(dragEl)), S(!0);
      var E = lastChild(i, p.draggable);
      if (!E || _ghostIsLast(s, w, this) && !E.animated) {
        if (E === dragEl)
          return S(!1);
        if (E && i === s.target && (a = E), a && (u = getRect(a)), _onMove(rootEl, i, dragEl, c, a, u, s, !!a) !== !1)
          return b(), E && E.nextSibling ? i.insertBefore(dragEl, E.nextSibling) : i.appendChild(dragEl), parentEl = i, P(), S(!0);
      } else if (E && _ghostIsFirst(s, w, this)) {
        var C = getChild(i, 0, p, !0);
        if (C === dragEl)
          return S(!1);
        if (a = C, u = getRect(a), _onMove(rootEl, i, dragEl, c, a, u, s, !1) !== !1)
          return b(), i.insertBefore(dragEl, C), parentEl = i, P(), S(!0);
      } else if (a.parentNode === i) {
        u = getRect(a);
        var k = 0, $, x = dragEl.parentNode !== i, T = !_dragElInRowColumn(dragEl.animated && dragEl.toRect || c, a.animated && a.toRect || u, w), O = w ? "top" : "left", M = isScrolledPast(a, "top", "top") || isScrolledPast(dragEl, "top", "top"), D = M ? M.scrollTop : void 0;
        lastTarget !== a && ($ = u[O], pastFirstInvertThresh = !1, isCircumstantialInvert = !T && p.invertSwap || x), k = _getSwapDirection(s, a, u, w, T ? 1 : p.swapThreshold, p.invertedSwapThreshold == null ? p.swapThreshold : p.invertedSwapThreshold, isCircumstantialInvert, lastTarget === a);
        var j;
        if (k !== 0) {
          var I = index$7(dragEl);
          do
            I -= k, j = parentEl.children[I];
          while (j && (css(j, "display") === "none" || j === ghostEl));
        }
        if (k === 0 || j === a)
          return S(!1);
        lastTarget = a, lastDirection = k;
        var A = a.nextElementSibling, L = !1;
        L = k === 1;
        var N = _onMove(rootEl, i, dragEl, c, a, u, s, L);
        if (N !== !1)
          return (N === 1 || N === -1) && (L = N === 1), _silent = !0, setTimeout(_unsilent, 30), b(), L && !A ? i.appendChild(dragEl) : a.parentNode.insertBefore(dragEl, L ? A : a), M && scrollBy(M, 0, D - M.scrollTop), parentEl = dragEl.parentNode, $ !== void 0 && !isCircumstantialInvert && (targetMoveDistance = Math.abs($ - getRect(a)[O])), P(), S(!0);
      }
      if (i.contains(dragEl))
        return S(!1);
    }
    return !1;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function r() {
    off(document, "mousemove", this._onTouchMove), off(document, "touchmove", this._onTouchMove), off(document, "pointermove", this._onTouchMove), off(document, "dragover", nearestEmptyInsertDetectEvent), off(document, "mousemove", nearestEmptyInsertDetectEvent), off(document, "touchmove", nearestEmptyInsertDetectEvent);
  },
  _offUpEvents: function r() {
    var s = this.el.ownerDocument;
    off(s, "mouseup", this._onDrop), off(s, "touchend", this._onDrop), off(s, "pointerup", this._onDrop), off(s, "touchcancel", this._onDrop), off(document, "selectstart", this);
  },
  _onDrop: function r(s) {
    var i = this.el, a = this.options;
    if (newIndex = index$7(dragEl), newDraggableIndex = index$7(dragEl, a.draggable), pluginEvent("drop", this, {
      evt: s
    }), parentEl = dragEl && dragEl.parentNode, newIndex = index$7(dragEl), newDraggableIndex = index$7(dragEl, a.draggable), Sortable.eventCanceled) {
      this._nulling();
      return;
    }
    awaitingDragStarted = !1, isCircumstantialInvert = !1, pastFirstInvertThresh = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), _cancelNextTick(this.cloneId), _cancelNextTick(this._dragStartId), this.nativeDraggable && (off(document, "drop", this), off(i, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), Safari && css(document.body, "user-select", ""), css(dragEl, "transform", ""), s && (moved && (s.cancelable && s.preventDefault(), !a.dropBubble && s.stopPropagation()), ghostEl && ghostEl.parentNode && ghostEl.parentNode.removeChild(ghostEl), (rootEl === parentEl || putSortable && putSortable.lastPutMode !== "clone") && cloneEl && cloneEl.parentNode && cloneEl.parentNode.removeChild(cloneEl), dragEl && (this.nativeDraggable && off(dragEl, "dragend", this), _disableDraggable(dragEl), dragEl.style["will-change"] = "", moved && !awaitingDragStarted && toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : this.options.ghostClass, !1), toggleClass(dragEl, this.options.chosenClass, !1), _dispatchEvent({
      sortable: this,
      name: "unchoose",
      toEl: parentEl,
      newIndex: null,
      newDraggableIndex: null,
      originalEvent: s
    }), rootEl !== parentEl ? (newIndex >= 0 && (_dispatchEvent({
      rootEl: parentEl,
      name: "add",
      toEl: parentEl,
      fromEl: rootEl,
      originalEvent: s
    }), _dispatchEvent({
      sortable: this,
      name: "remove",
      toEl: parentEl,
      originalEvent: s
    }), _dispatchEvent({
      rootEl: parentEl,
      name: "sort",
      toEl: parentEl,
      fromEl: rootEl,
      originalEvent: s
    }), _dispatchEvent({
      sortable: this,
      name: "sort",
      toEl: parentEl,
      originalEvent: s
    })), putSortable && putSortable.save()) : newIndex !== oldIndex && newIndex >= 0 && (_dispatchEvent({
      sortable: this,
      name: "update",
      toEl: parentEl,
      originalEvent: s
    }), _dispatchEvent({
      sortable: this,
      name: "sort",
      toEl: parentEl,
      originalEvent: s
    })), Sortable.active && ((newIndex == null || newIndex === -1) && (newIndex = oldIndex, newDraggableIndex = oldDraggableIndex), _dispatchEvent({
      sortable: this,
      name: "end",
      toEl: parentEl,
      originalEvent: s
    }), this.save()))), this._nulling();
  },
  _nulling: function r() {
    pluginEvent("nulling", this), rootEl = dragEl = parentEl = ghostEl = nextEl = cloneEl = lastDownEl = cloneHidden = tapEvt = touchEvt = moved = newIndex = newDraggableIndex = oldIndex = oldDraggableIndex = lastTarget = lastDirection = putSortable = activeGroup = Sortable.dragged = Sortable.ghost = Sortable.clone = Sortable.active = null, savedInputChecked.forEach(function(s) {
      s.checked = !0;
    }), savedInputChecked.length = lastDx = lastDy = 0;
  },
  handleEvent: function r(s) {
    switch (s.type) {
      case "drop":
      case "dragend":
        this._onDrop(s);
        break;
      case "dragenter":
      case "dragover":
        dragEl && (this._onDragOver(s), _globalDragOver(s));
        break;
      case "selectstart":
        s.preventDefault();
        break;
    }
  },
  /**
   * Serializes the item into an array of string.
   * @returns {String[]}
   */
  toArray: function r() {
    for (var s = [], i, a = this.el.children, c = 0, u = a.length, l = this.options; c < u; c++)
      i = a[c], closest(i, l.draggable, this.el, !1) && s.push(i.getAttribute(l.dataIdAttr) || _generateId(i));
    return s;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function r(s, i) {
    var a = {}, c = this.el;
    this.toArray().forEach(function(u, l) {
      var p = c.children[l];
      closest(p, this.options.draggable, c, !1) && (a[u] = p);
    }, this), i && this.captureAnimationState(), s.forEach(function(u) {
      a[u] && (c.removeChild(a[u]), c.appendChild(a[u]));
    }), i && this.animateAll();
  },
  /**
   * Save the current sorting
   */
  save: function r() {
    var s = this.options.store;
    s && s.set && s.set(this);
  },
  /**
   * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
   * @param   {HTMLElement}  el
   * @param   {String}       [selector]  default: `options.draggable`
   * @returns {HTMLElement|null}
   */
  closest: function r(s, i) {
    return closest(s, i || this.options.draggable, this.el, !1);
  },
  /**
   * Set/get option
   * @param   {string} name
   * @param   {*}      [value]
   * @returns {*}
   */
  option: function r(s, i) {
    var a = this.options;
    if (i === void 0)
      return a[s];
    var c = PluginManager.modifyOption(this, s, i);
    typeof c < "u" ? a[s] = c : a[s] = i, s === "group" && _prepareGroup(a);
  },
  /**
   * Destroy
   */
  destroy: function r() {
    pluginEvent("destroy", this);
    var s = this.el;
    s[expando] = null, off(s, "mousedown", this._onTapStart), off(s, "touchstart", this._onTapStart), off(s, "pointerdown", this._onTapStart), this.nativeDraggable && (off(s, "dragover", this), off(s, "dragenter", this)), Array.prototype.forEach.call(s.querySelectorAll("[draggable]"), function(i) {
      i.removeAttribute("draggable");
    }), this._onDrop(), this._disableDelayedDragEvents(), sortables.splice(sortables.indexOf(this.el), 1), this.el = s = null;
  },
  _hideClone: function r() {
    if (!cloneHidden) {
      if (pluginEvent("hideClone", this), Sortable.eventCanceled)
        return;
      css(cloneEl, "display", "none"), this.options.removeCloneOnHide && cloneEl.parentNode && cloneEl.parentNode.removeChild(cloneEl), cloneHidden = !0;
    }
  },
  _showClone: function r(s) {
    if (s.lastPutMode !== "clone") {
      this._hideClone();
      return;
    }
    if (cloneHidden) {
      if (pluginEvent("showClone", this), Sortable.eventCanceled)
        return;
      dragEl.parentNode == rootEl && !this.options.group.revertClone ? rootEl.insertBefore(cloneEl, dragEl) : nextEl ? rootEl.insertBefore(cloneEl, nextEl) : rootEl.appendChild(cloneEl), this.options.group.revertClone && this.animate(dragEl, cloneEl), css(cloneEl, "display", ""), cloneHidden = !1;
    }
  }
};
function _globalDragOver(r) {
  r.dataTransfer && (r.dataTransfer.dropEffect = "move"), r.cancelable && r.preventDefault();
}
function _onMove(r, s, i, a, c, u, l, p) {
  var d, m = r[expando], v = m.options.onMove, f;
  return window.CustomEvent && !IE11OrLess && !Edge ? d = new CustomEvent("move", {
    bubbles: !0,
    cancelable: !0
  }) : (d = document.createEvent("Event"), d.initEvent("move", !0, !0)), d.to = s, d.from = r, d.dragged = i, d.draggedRect = a, d.related = c || s, d.relatedRect = u || getRect(s), d.willInsertAfter = p, d.originalEvent = l, r.dispatchEvent(d), v && (f = v.call(m, d, l)), f;
}
function _disableDraggable(r) {
  r.draggable = !1;
}
function _unsilent() {
  _silent = !1;
}
function _ghostIsFirst(r, s, i) {
  var a = getRect(getChild(i.el, 0, i.options, !0)), c = 10;
  return s ? r.clientX < a.left - c || r.clientY < a.top && r.clientX < a.right : r.clientY < a.top - c || r.clientY < a.bottom && r.clientX < a.left;
}
function _ghostIsLast(r, s, i) {
  var a = getRect(lastChild(i.el, i.options.draggable)), c = 10;
  return s ? r.clientX > a.right + c || r.clientX <= a.right && r.clientY > a.bottom && r.clientX >= a.left : r.clientX > a.right && r.clientY > a.top || r.clientX <= a.right && r.clientY > a.bottom + c;
}
function _getSwapDirection(r, s, i, a, c, u, l, p) {
  var d = a ? r.clientY : r.clientX, m = a ? i.height : i.width, v = a ? i.top : i.left, f = a ? i.bottom : i.right, h = !1;
  if (!l) {
    if (p && targetMoveDistance < m * c) {
      if (!pastFirstInvertThresh && (lastDirection === 1 ? d > v + m * u / 2 : d < f - m * u / 2) && (pastFirstInvertThresh = !0), pastFirstInvertThresh)
        h = !0;
      else if (lastDirection === 1 ? d < v + targetMoveDistance : d > f - targetMoveDistance)
        return -lastDirection;
    } else if (d > v + m * (1 - c) / 2 && d < f - m * (1 - c) / 2)
      return _getInsertDirection(s);
  }
  return h = h || l, h && (d < v + m * u / 2 || d > f - m * u / 2) ? d > v + m / 2 ? 1 : -1 : 0;
}
function _getInsertDirection(r) {
  return index$7(dragEl) < index$7(r) ? 1 : -1;
}
function _generateId(r) {
  for (var s = r.tagName + r.className + r.src + r.href + r.textContent, i = s.length, a = 0; i--; )
    a += s.charCodeAt(i);
  return a.toString(36);
}
function _saveInputCheckedState(r) {
  savedInputChecked.length = 0;
  for (var s = r.getElementsByTagName("input"), i = s.length; i--; ) {
    var a = s[i];
    a.checked && savedInputChecked.push(a);
  }
}
function _nextTick(r) {
  return setTimeout(r, 0);
}
function _cancelNextTick(r) {
  return clearTimeout(r);
}
documentExists && on(document, "touchmove", function(r) {
  (Sortable.active || awaitingDragStarted) && r.cancelable && r.preventDefault();
});
Sortable.utils = {
  on,
  off,
  css,
  find,
  is: function r(s, i) {
    return !!closest(s, i, s, !1);
  },
  extend,
  throttle,
  closest,
  toggleClass,
  clone,
  index: index$7,
  nextTick: _nextTick,
  cancelNextTick: _cancelNextTick,
  detectDirection: _detectDirection,
  getChild
};
Sortable.get = function(r) {
  return r[expando];
};
Sortable.mount = function() {
  for (var r = arguments.length, s = new Array(r), i = 0; i < r; i++)
    s[i] = arguments[i];
  s[0].constructor === Array && (s = s[0]), s.forEach(function(a) {
    if (!a.prototype || !a.prototype.constructor)
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(a));
    a.utils && (Sortable.utils = _objectSpread2(_objectSpread2({}, Sortable.utils), a.utils)), PluginManager.mount(a);
  });
};
Sortable.create = function(r, s) {
  return new Sortable(r, s);
};
Sortable.version = version$1;
var autoScrolls = [], scrollEl, scrollRootEl, scrolling = !1, lastAutoScrollX, lastAutoScrollY, touchEvt$1, pointerElemChangedInterval;
function AutoScrollPlugin() {
  function r() {
    this.defaults = {
      scroll: !0,
      forceAutoScrollFallback: !1,
      scrollSensitivity: 30,
      scrollSpeed: 10,
      bubbleScroll: !0
    };
    for (var s in this)
      s.charAt(0) === "_" && typeof this[s] == "function" && (this[s] = this[s].bind(this));
  }
  return r.prototype = {
    dragStarted: function(i) {
      var a = i.originalEvent;
      this.sortable.nativeDraggable ? on(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? on(document, "pointermove", this._handleFallbackAutoScroll) : a.touches ? on(document, "touchmove", this._handleFallbackAutoScroll) : on(document, "mousemove", this._handleFallbackAutoScroll);
    },
    dragOverCompleted: function(i) {
      var a = i.originalEvent;
      !this.options.dragOverBubble && !a.rootEl && this._handleAutoScroll(a);
    },
    drop: function() {
      this.sortable.nativeDraggable ? off(document, "dragover", this._handleAutoScroll) : (off(document, "pointermove", this._handleFallbackAutoScroll), off(document, "touchmove", this._handleFallbackAutoScroll), off(document, "mousemove", this._handleFallbackAutoScroll)), clearPointerElemChangedInterval(), clearAutoScrolls(), cancelThrottle();
    },
    nulling: function() {
      touchEvt$1 = scrollRootEl = scrollEl = scrolling = pointerElemChangedInterval = lastAutoScrollX = lastAutoScrollY = null, autoScrolls.length = 0;
    },
    _handleFallbackAutoScroll: function(i) {
      this._handleAutoScroll(i, !0);
    },
    _handleAutoScroll: function(i, a) {
      var c = this, u = (i.touches ? i.touches[0] : i).clientX, l = (i.touches ? i.touches[0] : i).clientY, p = document.elementFromPoint(u, l);
      if (touchEvt$1 = i, a || this.options.forceAutoScrollFallback || Edge || IE11OrLess || Safari) {
        autoScroll(i, this.options, p, a);
        var d = getParentAutoScrollElement(p, !0);
        scrolling && (!pointerElemChangedInterval || u !== lastAutoScrollX || l !== lastAutoScrollY) && (pointerElemChangedInterval && clearPointerElemChangedInterval(), pointerElemChangedInterval = setInterval(function() {
          var m = getParentAutoScrollElement(document.elementFromPoint(u, l), !0);
          m !== d && (d = m, clearAutoScrolls()), autoScroll(i, c.options, m, a);
        }, 10), lastAutoScrollX = u, lastAutoScrollY = l);
      } else {
        if (!this.options.bubbleScroll || getParentAutoScrollElement(p, !0) === getWindowScrollingElement()) {
          clearAutoScrolls();
          return;
        }
        autoScroll(i, this.options, getParentAutoScrollElement(p, !1), !1);
      }
    }
  }, _extends(r, {
    pluginName: "scroll",
    initializeByDefault: !0
  });
}
function clearAutoScrolls() {
  autoScrolls.forEach(function(r) {
    clearInterval(r.pid);
  }), autoScrolls = [];
}
function clearPointerElemChangedInterval() {
  clearInterval(pointerElemChangedInterval);
}
var autoScroll = throttle(function(r, s, i, a) {
  if (s.scroll) {
    var c = (r.touches ? r.touches[0] : r).clientX, u = (r.touches ? r.touches[0] : r).clientY, l = s.scrollSensitivity, p = s.scrollSpeed, d = getWindowScrollingElement(), m = !1, v;
    scrollRootEl !== i && (scrollRootEl = i, clearAutoScrolls(), scrollEl = s.scroll, v = s.scrollFn, scrollEl === !0 && (scrollEl = getParentAutoScrollElement(i, !0)));
    var f = 0, h = scrollEl;
    do {
      var w = h, g = getRect(w), _ = g.top, y = g.bottom, b = g.left, S = g.right, P = g.width, E = g.height, C = void 0, k = void 0, $ = w.scrollWidth, x = w.scrollHeight, T = css(w), O = w.scrollLeft, M = w.scrollTop;
      w === d ? (C = P < $ && (T.overflowX === "auto" || T.overflowX === "scroll" || T.overflowX === "visible"), k = E < x && (T.overflowY === "auto" || T.overflowY === "scroll" || T.overflowY === "visible")) : (C = P < $ && (T.overflowX === "auto" || T.overflowX === "scroll"), k = E < x && (T.overflowY === "auto" || T.overflowY === "scroll"));
      var D = C && (Math.abs(S - c) <= l && O + P < $) - (Math.abs(b - c) <= l && !!O), j = k && (Math.abs(y - u) <= l && M + E < x) - (Math.abs(_ - u) <= l && !!M);
      if (!autoScrolls[f])
        for (var I = 0; I <= f; I++)
          autoScrolls[I] || (autoScrolls[I] = {});
      (autoScrolls[f].vx != D || autoScrolls[f].vy != j || autoScrolls[f].el !== w) && (autoScrolls[f].el = w, autoScrolls[f].vx = D, autoScrolls[f].vy = j, clearInterval(autoScrolls[f].pid), (D != 0 || j != 0) && (m = !0, autoScrolls[f].pid = setInterval(function() {
        a && this.layer === 0 && Sortable.active._onTouchMove(touchEvt$1);
        var A = autoScrolls[this.layer].vy ? autoScrolls[this.layer].vy * p : 0, L = autoScrolls[this.layer].vx ? autoScrolls[this.layer].vx * p : 0;
        typeof v == "function" && v.call(Sortable.dragged.parentNode[expando], L, A, r, touchEvt$1, autoScrolls[this.layer].el) !== "continue" || scrollBy(autoScrolls[this.layer].el, L, A);
      }.bind({
        layer: f
      }), 24))), f++;
    } while (s.bubbleScroll && h !== d && (h = getParentAutoScrollElement(h, !1)));
    scrolling = m;
  }
}, 30), drop = function r(s) {
  var i = s.originalEvent, a = s.putSortable, c = s.dragEl, u = s.activeSortable, l = s.dispatchSortableEvent, p = s.hideGhostForTarget, d = s.unhideGhostForTarget;
  if (i) {
    var m = a || u;
    p();
    var v = i.changedTouches && i.changedTouches.length ? i.changedTouches[0] : i, f = document.elementFromPoint(v.clientX, v.clientY);
    d(), m && !m.el.contains(f) && (l("spill"), this.onSpill({
      dragEl: c,
      putSortable: a
    }));
  }
};
function Revert() {
}
Revert.prototype = {
  startIndex: null,
  dragStart: function r(s) {
    var i = s.oldDraggableIndex;
    this.startIndex = i;
  },
  onSpill: function r(s) {
    var i = s.dragEl, a = s.putSortable;
    this.sortable.captureAnimationState(), a && a.captureAnimationState();
    var c = getChild(this.sortable.el, this.startIndex, this.options);
    c ? this.sortable.el.insertBefore(i, c) : this.sortable.el.appendChild(i), this.sortable.animateAll(), a && a.animateAll();
  },
  drop
};
_extends(Revert, {
  pluginName: "revertOnSpill"
});
function Remove() {
}
Remove.prototype = {
  onSpill: function r(s) {
    var i = s.dragEl, a = s.putSortable, c = a || this.sortable;
    c.captureAnimationState(), i.parentNode && i.parentNode.removeChild(i), c.animateAll();
  },
  drop
};
_extends(Remove, {
  pluginName: "removeOnSpill"
});
var lastSwapEl;
function SwapPlugin() {
  function r() {
    this.defaults = {
      swapClass: "sortable-swap-highlight"
    };
  }
  return r.prototype = {
    dragStart: function(i) {
      var a = i.dragEl;
      lastSwapEl = a;
    },
    dragOverValid: function(i) {
      var a = i.completed, c = i.target, u = i.onMove, l = i.activeSortable, p = i.changed, d = i.cancel;
      if (l.options.swap) {
        var m = this.sortable.el, v = this.options;
        if (c && c !== m) {
          var f = lastSwapEl;
          u(c) !== !1 ? (toggleClass(c, v.swapClass, !0), lastSwapEl = c) : lastSwapEl = null, f && f !== lastSwapEl && toggleClass(f, v.swapClass, !1);
        }
        p(), a(!0), d();
      }
    },
    drop: function(i) {
      var a = i.activeSortable, c = i.putSortable, u = i.dragEl, l = c || this.sortable, p = this.options;
      lastSwapEl && toggleClass(lastSwapEl, p.swapClass, !1), lastSwapEl && (p.swap || c && c.options.swap) && u !== lastSwapEl && (l.captureAnimationState(), l !== a && a.captureAnimationState(), swapNodes(u, lastSwapEl), l.animateAll(), l !== a && a.animateAll());
    },
    nulling: function() {
      lastSwapEl = null;
    }
  }, _extends(r, {
    pluginName: "swap",
    eventProperties: function() {
      return {
        swapItem: lastSwapEl
      };
    }
  });
}
function swapNodes(r, s) {
  var i = r.parentNode, a = s.parentNode, c, u;
  !i || !a || i.isEqualNode(s) || a.isEqualNode(r) || (c = index$7(r), u = index$7(s), i.isEqualNode(a) && c < u && u++, i.insertBefore(s, i.children[c]), a.insertBefore(r, a.children[u]));
}
var multiDragElements = [], multiDragClones = [], lastMultiDragSelect, multiDragSortable, initialFolding = !1, folding = !1, dragStarted = !1, dragEl$1, clonesFromRect, clonesHidden;
function MultiDragPlugin() {
  function r(s) {
    for (var i in this)
      i.charAt(0) === "_" && typeof this[i] == "function" && (this[i] = this[i].bind(this));
    s.options.avoidImplicitDeselect || (s.options.supportPointer ? on(document, "pointerup", this._deselectMultiDrag) : (on(document, "mouseup", this._deselectMultiDrag), on(document, "touchend", this._deselectMultiDrag))), on(document, "keydown", this._checkKeyDown), on(document, "keyup", this._checkKeyUp), this.defaults = {
      selectedClass: "sortable-selected",
      multiDragKey: null,
      avoidImplicitDeselect: !1,
      setData: function(c, u) {
        var l = "";
        multiDragElements.length && multiDragSortable === s ? multiDragElements.forEach(function(p, d) {
          l += (d ? ", " : "") + p.textContent;
        }) : l = u.textContent, c.setData("Text", l);
      }
    };
  }
  return r.prototype = {
    multiDragKeyDown: !1,
    isMultiDrag: !1,
    delayStartGlobal: function(i) {
      var a = i.dragEl;
      dragEl$1 = a;
    },
    delayEnded: function() {
      this.isMultiDrag = ~multiDragElements.indexOf(dragEl$1);
    },
    setupClone: function(i) {
      var a = i.sortable, c = i.cancel;
      if (this.isMultiDrag) {
        for (var u = 0; u < multiDragElements.length; u++)
          multiDragClones.push(clone(multiDragElements[u])), multiDragClones[u].sortableIndex = multiDragElements[u].sortableIndex, multiDragClones[u].draggable = !1, multiDragClones[u].style["will-change"] = "", toggleClass(multiDragClones[u], this.options.selectedClass, !1), multiDragElements[u] === dragEl$1 && toggleClass(multiDragClones[u], this.options.chosenClass, !1);
        a._hideClone(), c();
      }
    },
    clone: function(i) {
      var a = i.sortable, c = i.rootEl, u = i.dispatchSortableEvent, l = i.cancel;
      this.isMultiDrag && (this.options.removeCloneOnHide || multiDragElements.length && multiDragSortable === a && (insertMultiDragClones(!0, c), u("clone"), l()));
    },
    showClone: function(i) {
      var a = i.cloneNowShown, c = i.rootEl, u = i.cancel;
      this.isMultiDrag && (insertMultiDragClones(!1, c), multiDragClones.forEach(function(l) {
        css(l, "display", "");
      }), a(), clonesHidden = !1, u());
    },
    hideClone: function(i) {
      var a = this, c = i.sortable, u = i.cloneNowHidden, l = i.cancel;
      this.isMultiDrag && (multiDragClones.forEach(function(p) {
        css(p, "display", "none"), a.options.removeCloneOnHide && p.parentNode && p.parentNode.removeChild(p);
      }), u(), clonesHidden = !0, l());
    },
    dragStartGlobal: function(i) {
      var a = i.sortable;
      !this.isMultiDrag && multiDragSortable && multiDragSortable.multiDrag._deselectMultiDrag(), multiDragElements.forEach(function(c) {
        c.sortableIndex = index$7(c);
      }), multiDragElements = multiDragElements.sort(function(c, u) {
        return c.sortableIndex - u.sortableIndex;
      }), dragStarted = !0;
    },
    dragStarted: function(i) {
      var a = this, c = i.sortable;
      if (this.isMultiDrag) {
        if (this.options.sort && (c.captureAnimationState(), this.options.animation)) {
          multiDragElements.forEach(function(l) {
            l !== dragEl$1 && css(l, "position", "absolute");
          });
          var u = getRect(dragEl$1, !1, !0, !0);
          multiDragElements.forEach(function(l) {
            l !== dragEl$1 && setRect(l, u);
          }), folding = !0, initialFolding = !0;
        }
        c.animateAll(function() {
          folding = !1, initialFolding = !1, a.options.animation && multiDragElements.forEach(function(l) {
            unsetRect(l);
          }), a.options.sort && removeMultiDragElements();
        });
      }
    },
    dragOver: function(i) {
      var a = i.target, c = i.completed, u = i.cancel;
      folding && ~multiDragElements.indexOf(a) && (c(!1), u());
    },
    revert: function(i) {
      var a = i.fromSortable, c = i.rootEl, u = i.sortable, l = i.dragRect;
      multiDragElements.length > 1 && (multiDragElements.forEach(function(p) {
        u.addAnimationState({
          target: p,
          rect: folding ? getRect(p) : l
        }), unsetRect(p), p.fromRect = l, a.removeAnimationState(p);
      }), folding = !1, insertMultiDragElements(!this.options.removeCloneOnHide, c));
    },
    dragOverCompleted: function(i) {
      var a = i.sortable, c = i.isOwner, u = i.insertion, l = i.activeSortable, p = i.parentEl, d = i.putSortable, m = this.options;
      if (u) {
        if (c && l._hideClone(), initialFolding = !1, m.animation && multiDragElements.length > 1 && (folding || !c && !l.options.sort && !d)) {
          var v = getRect(dragEl$1, !1, !0, !0);
          multiDragElements.forEach(function(h) {
            h !== dragEl$1 && (setRect(h, v), p.appendChild(h));
          }), folding = !0;
        }
        if (!c)
          if (folding || removeMultiDragElements(), multiDragElements.length > 1) {
            var f = clonesHidden;
            l._showClone(a), l.options.animation && !clonesHidden && f && multiDragClones.forEach(function(h) {
              l.addAnimationState({
                target: h,
                rect: clonesFromRect
              }), h.fromRect = clonesFromRect, h.thisAnimationDuration = null;
            });
          } else
            l._showClone(a);
      }
    },
    dragOverAnimationCapture: function(i) {
      var a = i.dragRect, c = i.isOwner, u = i.activeSortable;
      if (multiDragElements.forEach(function(p) {
        p.thisAnimationDuration = null;
      }), u.options.animation && !c && u.multiDrag.isMultiDrag) {
        clonesFromRect = _extends({}, a);
        var l = matrix(dragEl$1, !0);
        clonesFromRect.top -= l.f, clonesFromRect.left -= l.e;
      }
    },
    dragOverAnimationComplete: function() {
      folding && (folding = !1, removeMultiDragElements());
    },
    drop: function(i) {
      var a = i.originalEvent, c = i.rootEl, u = i.parentEl, l = i.sortable, p = i.dispatchSortableEvent, d = i.oldIndex, m = i.putSortable, v = m || this.sortable;
      if (a) {
        var f = this.options, h = u.children;
        if (!dragStarted)
          if (f.multiDragKey && !this.multiDragKeyDown && this._deselectMultiDrag(), toggleClass(dragEl$1, f.selectedClass, !~multiDragElements.indexOf(dragEl$1)), ~multiDragElements.indexOf(dragEl$1))
            multiDragElements.splice(multiDragElements.indexOf(dragEl$1), 1), lastMultiDragSelect = null, dispatchEvent({
              sortable: l,
              rootEl: c,
              name: "deselect",
              targetEl: dragEl$1,
              originalEvent: a
            });
          else {
            if (multiDragElements.push(dragEl$1), dispatchEvent({
              sortable: l,
              rootEl: c,
              name: "select",
              targetEl: dragEl$1,
              originalEvent: a
            }), a.shiftKey && lastMultiDragSelect && l.el.contains(lastMultiDragSelect)) {
              var w = index$7(lastMultiDragSelect), g = index$7(dragEl$1);
              if (~w && ~g && w !== g) {
                var _, y;
                for (g > w ? (y = w, _ = g) : (y = g, _ = w + 1); y < _; y++)
                  ~multiDragElements.indexOf(h[y]) || (toggleClass(h[y], f.selectedClass, !0), multiDragElements.push(h[y]), dispatchEvent({
                    sortable: l,
                    rootEl: c,
                    name: "select",
                    targetEl: h[y],
                    originalEvent: a
                  }));
              }
            } else
              lastMultiDragSelect = dragEl$1;
            multiDragSortable = v;
          }
        if (dragStarted && this.isMultiDrag) {
          if (folding = !1, (u[expando].options.sort || u !== c) && multiDragElements.length > 1) {
            var b = getRect(dragEl$1), S = index$7(dragEl$1, ":not(." + this.options.selectedClass + ")");
            if (!initialFolding && f.animation && (dragEl$1.thisAnimationDuration = null), v.captureAnimationState(), !initialFolding && (f.animation && (dragEl$1.fromRect = b, multiDragElements.forEach(function(E) {
              if (E.thisAnimationDuration = null, E !== dragEl$1) {
                var C = folding ? getRect(E) : b;
                E.fromRect = C, v.addAnimationState({
                  target: E,
                  rect: C
                });
              }
            })), removeMultiDragElements(), multiDragElements.forEach(function(E) {
              h[S] ? u.insertBefore(E, h[S]) : u.appendChild(E), S++;
            }), d === index$7(dragEl$1))) {
              var P = !1;
              multiDragElements.forEach(function(E) {
                if (E.sortableIndex !== index$7(E)) {
                  P = !0;
                  return;
                }
              }), P && p("update");
            }
            multiDragElements.forEach(function(E) {
              unsetRect(E);
            }), v.animateAll();
          }
          multiDragSortable = v;
        }
        (c === u || m && m.lastPutMode !== "clone") && multiDragClones.forEach(function(E) {
          E.parentNode && E.parentNode.removeChild(E);
        });
      }
    },
    nullingGlobal: function() {
      this.isMultiDrag = dragStarted = !1, multiDragClones.length = 0;
    },
    destroyGlobal: function() {
      this._deselectMultiDrag(), off(document, "pointerup", this._deselectMultiDrag), off(document, "mouseup", this._deselectMultiDrag), off(document, "touchend", this._deselectMultiDrag), off(document, "keydown", this._checkKeyDown), off(document, "keyup", this._checkKeyUp);
    },
    _deselectMultiDrag: function(i) {
      if (!(typeof dragStarted < "u" && dragStarted) && multiDragSortable === this.sortable && !(i && closest(i.target, this.options.draggable, this.sortable.el, !1)) && !(i && i.button !== 0))
        for (; multiDragElements.length; ) {
          var a = multiDragElements[0];
          toggleClass(a, this.options.selectedClass, !1), multiDragElements.shift(), dispatchEvent({
            sortable: this.sortable,
            rootEl: this.sortable.el,
            name: "deselect",
            targetEl: a,
            originalEvent: i
          });
        }
    },
    _checkKeyDown: function(i) {
      i.key === this.options.multiDragKey && (this.multiDragKeyDown = !0);
    },
    _checkKeyUp: function(i) {
      i.key === this.options.multiDragKey && (this.multiDragKeyDown = !1);
    }
  }, _extends(r, {
    // Static methods & properties
    pluginName: "multiDrag",
    utils: {
      /**
       * Selects the provided multi-drag item
       * @param  {HTMLElement} el    The element to be selected
       */
      select: function(i) {
        var a = i.parentNode[expando];
        !a || !a.options.multiDrag || ~multiDragElements.indexOf(i) || (multiDragSortable && multiDragSortable !== a && (multiDragSortable.multiDrag._deselectMultiDrag(), multiDragSortable = a), toggleClass(i, a.options.selectedClass, !0), multiDragElements.push(i));
      },
      /**
       * Deselects the provided multi-drag item
       * @param  {HTMLElement} el    The element to be deselected
       */
      deselect: function(i) {
        var a = i.parentNode[expando], c = multiDragElements.indexOf(i);
        !a || !a.options.multiDrag || !~c || (toggleClass(i, a.options.selectedClass, !1), multiDragElements.splice(c, 1));
      }
    },
    eventProperties: function() {
      var i = this, a = [], c = [];
      return multiDragElements.forEach(function(u) {
        a.push({
          multiDragElement: u,
          index: u.sortableIndex
        });
        var l;
        folding && u !== dragEl$1 ? l = -1 : folding ? l = index$7(u, ":not(." + i.options.selectedClass + ")") : l = index$7(u), c.push({
          multiDragElement: u,
          index: l
        });
      }), {
        items: _toConsumableArray(multiDragElements),
        clones: [].concat(multiDragClones),
        oldIndicies: a,
        newIndicies: c
      };
    },
    optionListeners: {
      multiDragKey: function(i) {
        return i = i.toLowerCase(), i === "ctrl" ? i = "Control" : i.length > 1 && (i = i.charAt(0).toUpperCase() + i.substr(1)), i;
      }
    }
  });
}
function insertMultiDragElements(r, s) {
  multiDragElements.forEach(function(i, a) {
    var c = s.children[i.sortableIndex + (r ? Number(a) : 0)];
    c ? s.insertBefore(i, c) : s.appendChild(i);
  });
}
function insertMultiDragClones(r, s) {
  multiDragClones.forEach(function(i, a) {
    var c = s.children[i.sortableIndex + (r ? Number(a) : 0)];
    c ? s.insertBefore(i, c) : s.appendChild(i);
  });
}
function removeMultiDragElements() {
  multiDragElements.forEach(function(r) {
    r !== dragEl$1 && r.parentNode && r.parentNode.removeChild(r);
  });
}
Sortable.mount(new AutoScrollPlugin());
Sortable.mount(Remove, Revert);
const _withScopeId$1 = (r) => (pushScopeId("data-v-c0ff0ef8"), r = r(), popScopeId(), r), _hoisted_1$2 = { class: "flex flex-wrap" }, _hoisted_2$1 = {
  key: 0,
  class: "w-full h-full relative"
}, _hoisted_3$1 = { class: "w-full h-full flex items-center justify-center" }, _hoisted_4 = { class: "absolute z-[1] flex items-center justify-center w-full h-full inset-0 bg-black bg-opacity-60 operation" }, _hoisted_5 = { class: "w-full h-full flex items-center justify-center flex-col content-wrap" }, _hoisted_6 = { class: "leading-none text-xs mt-[10px] text-secondary" }, _hoisted_7 = { class: "w-full h-full relative" }, _hoisted_8 = { class: "w-full h-full flex items-center justify-center" }, _hoisted_9 = { class: "absolute z-[1] flex items-center justify-center w-full h-full inset-0 bg-black bg-opacity-60 operation" }, _hoisted_10 = { class: "w-full h-full flex items-center justify-center flex-col content-wrap" }, _hoisted_11 = { class: "leading-none text-xs mt-[10px] text-secondary" }, _sfc_main$3 = /* @__PURE__ */ defineComponent({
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
  setup(r, { emit: s }) {
    const i = r, a = s, c = computed({
      get() {
        return i.modelValue;
      },
      set(y) {
        a("update:modelValue", y);
      }
    }), u = reactive({
      data: []
    });
    let l = reactive([]);
    const p = () => {
      c.value = toRaw(u.data).toString(), l = toRaw(u.data).map((y) => y.indexOf("data:image") != -1 ? y : img(y));
    }, d = computed(() => i.limit - u.data.length);
    watch(() => c.value, () => {
      c.value.indexOf("data:image") != -1 ? u.data = [c.value] : u.data = [
        ...c.value.split(",").filter((y) => y)
      ], p();
    }, { immediate: !0 });
    const m = computed(() => ({
      width: i.width,
      height: i.height
    })), v = (y) => {
      i.limit == 1 ? (u.data.splice(0, 1), y && u.data.push(y.url)) : (y.forEach((b) => {
        u.data.length < i.limit && u.data.push(b.url);
      }), nextTick(() => {
        _();
      })), p(), nextTick(() => {
        a("change", c.value);
      });
    }, f = (y = 0) => {
      u.data.splice(y, 1), p();
    }, h = reactive({
      show: !1,
      index: 0
    }), w = (y = 0) => {
      h.show = !0, h.index = y;
    }, g = ref(null);
    onMounted(() => {
      nextTick(() => {
        _();
      });
    });
    const _ = () => {
      i.limit != 1 && Sortable.create(g.value, {
        group: "image-wrap",
        animation: 300,
        onEnd: (y) => {
          const b = u.data[y.oldIndex];
          u.data.splice(y.oldIndex, 1), u.data.splice(y.newIndex, 0, b), p();
        }
      });
    };
    return (y, b) => {
      const S = resolveComponent("el-image"), P = resolveComponent("icon"), E = resolveComponent("upload-attachment"), C = resolveComponent("el-image-viewer");
      return openBlock(), createElementBlock(Fragment, null, [
        createElementVNode("div", _hoisted_1$2, [
          r.limit == 1 ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: normalizeClass(["rounded cursor-pointer overflow-hidden relative border border-solid border-color image-wrap mr-[10px]", { "rounded-full": r.type == "avatar" }]),
            style: normalizeStyle(m.value)
          }, [
            u.data.length ? (openBlock(), createElementBlock("div", _hoisted_2$1, [
              createElementVNode("div", _hoisted_3$1, [
                createVNode(S, {
                  class: "w-full h-full",
                  src: u.data[0].indexOf("data:image") != -1 ? u.data[0] : unref(img)(u.data[0]),
                  fit: r.imageFit
                }, null, 8, ["src", "fit"])
              ]),
              createElementVNode("div", _hoisted_4, [
                createVNode(P, {
                  name: "element ZoomIn",
                  color: "#fff",
                  size: "18px",
                  class: "mr-[10px]",
                  onClick: b[0] || (b[0] = (k) => w())
                }),
                createVNode(P, {
                  name: "element Delete",
                  color: "#fff",
                  size: "18px",
                  onClick: withModifiers(f, ["stop"])
                }, null, 8, ["onClick"])
              ])
            ])) : (openBlock(), createBlock(E, {
              key: 1,
              limit: d.value,
              onConfirm: v
            }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_5, [
                  createVNode(P, {
                    name: "element Plus",
                    size: "20px",
                    color: "var(--el-text-color-secondary)"
                  }),
                  createElementVNode("div", _hoisted_6, toDisplayString(r.imageText || unref(t$1)("upload.root")), 1)
                ])
              ]),
              _: 1
            }, 8, ["limit"]))
          ], 6)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            createElementVNode("div", {
              class: "flex flex-wrap",
              ref_key: "imgListRef",
              ref: g
            }, [
              (openBlock(!0), createElementBlock(Fragment, null, renderList(u.data, (k, $) => (openBlock(), createElementBlock("div", {
                class: "rounded cursor-pointer overflow-hidden relative border border-solid border-color image-wrap mr-[10px] mb-[10px]",
                style: normalizeStyle(m.value),
                key: k + $
              }, [
                createElementVNode("div", _hoisted_7, [
                  createElementVNode("div", _hoisted_8, [
                    createVNode(S, {
                      src: unref(img)(k),
                      fit: "contain"
                    }, null, 8, ["src"])
                  ]),
                  createElementVNode("div", _hoisted_9, [
                    createVNode(P, {
                      name: "element ZoomIn",
                      color: "#fff",
                      size: "18px",
                      class: "mr-[10px]",
                      onClick: (x) => w($)
                    }, null, 8, ["onClick"]),
                    createVNode(P, {
                      name: "element Delete",
                      color: "#fff",
                      size: "18px",
                      onClick: (x) => f($)
                    }, null, 8, ["onClick"])
                  ])
                ])
              ], 4))), 128))
            ], 512),
            u.data.length < r.limit ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "rounded cursor-pointer overflow-hidden relative border border-dashed border-color",
              style: normalizeStyle(m.value)
            }, [
              createVNode(E, {
                limit: d.value,
                onConfirm: v
              }, {
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_10, [
                    createVNode(P, {
                      name: "element Plus",
                      size: "20px",
                      color: "var(--el-text-color-secondary)"
                    }),
                    createElementVNode("div", _hoisted_11, toDisplayString(r.imageText || unref(t$1)("upload.root")), 1)
                  ])
                ]),
                _: 1
              }, 8, ["limit"])
            ], 4)) : createCommentVNode("", !0)
          ], 64))
        ]),
        h.show ? (openBlock(), createBlock(C, {
          key: 0,
          "url-list": unref(l),
          onClose: b[1] || (b[1] = (k) => h.show = !1),
          "initial-index": h.index,
          "zoom-rate": 1
        }, null, 8, ["url-list", "initial-index"])) : createCommentVNode("", !0)
      ], 64);
    };
  }
}), index_vue_vue_type_style_index_0_scoped_c0ff0ef8_lang = "", index$5 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-c0ff0ef8"]]), index$6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: index$5
}, Symbol.toStringTag, { value: "Module" })), _withScopeId = (r) => (pushScopeId("data-v-0e4db2d0"), r = r(), popScopeId(), r), _hoisted_1$1 = ["onClick"], _hoisted_2 = { class: "mt-[16px] flex" }, _hoisted_3 = { class: "dialog-footer" }, _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: {
    modelValue: {
      type: Object,
      default: () => ({
        id: 0,
        name: "",
        parent: "",
        title: "",
        url: ""
      })
    },
    ignore: {
      type: Array,
      default: []
    }
  },
  emits: ["update:modelValue", "confirm", "success"],
  setup(r, { expose: s, emit: i }) {
    const a = r, c = () => {
      l.value = {
        id: 0,
        name: "",
        parent: "",
        title: "",
        url: ""
      };
    }, u = i, l = computed({
      get() {
        return a.modelValue;
      },
      set(b) {
        u("update:modelValue", b);
      }
    }), p = ref(), d = reactive({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        name: ""
      }
    }), m = ref(), v = ref(!1), f = () => {
      v.value = !0, h();
    }, h = (b = 1) => {
      d.loading = !0, d.page = b, getPageLink({
        page: d.page,
        limit: d.limit,
        ...d.searchParam
      }).then((S) => {
        d.loading = !1, d.data = S.data.data, d.data.forEach((P) => {
          P.checked = P.id == l.value.id;
        }), d.total = S.data.total, g();
      }).catch(() => {
        d.loading = !1;
      });
    };
    h();
    const w = (b, S) => {
      b ? l.value.id = S.id : l.value.id = 0, g();
    }, g = () => {
      nextTick(() => {
        for (let b = 0; b < d.data.length; b++)
          d.data[b].checked = !1, l.value.id == d.data[b].id && (d.data[b].checked = !0, Object.assign(l.value, d.data[b]));
      });
    }, _ = (b) => {
      b && (b.resetFields(), h());
    }, y = () => {
      if (l.value.id == 0) {
        ElMessage({
          type: "warning",
          message: `${t$1("请选择页面")}`
        });
        return;
      }
      l.value = {
        id: l.value.id,
        name: l.value.name,
        parent: l.value.parent,
        title: l.value.title,
        url: l.value.url
      }, v.value = !1;
    };
    return s({
      show: f,
      showDialog: v
    }), (b, S) => {
      const P = resolveComponent("Close"), E = resolveComponent("el-icon"), C = resolveComponent("ArrowRight"), k = resolveComponent("el-input"), $ = resolveComponent("el-checkbox"), x = resolveComponent("el-table-column"), T = resolveComponent("el-table"), O = resolveComponent("el-pagination"), M = resolveComponent("el-button"), D = resolveComponent("el-dialog"), j = resolveDirective("loading");
      return openBlock(), createElementBlock("div", null, [
        createElementVNode("div", { onClick: f }, [
          renderSlot(b.$slots, "default", {}, () => [
            createVNode(k, {
              modelValue: l.value.title,
              "onUpdate:modelValue": S[0] || (S[0] = (I) => l.value.title = I),
              placeholder: unref(t$1)("请选择跳转页面"),
              readonly: "",
              class: "link-input"
            }, {
              suffix: withCtx(() => [
                createElementVNode("div", {
                  onClick: withModifiers(c, ["stop"])
                }, [
                  l.value.name ? (openBlock(), createBlock(E, { key: 0 }, {
                    default: withCtx(() => [
                      createVNode(P)
                    ]),
                    _: 1
                  })) : (openBlock(), createBlock(E, { key: 1 }, {
                    default: withCtx(() => [
                      createVNode(C)
                    ]),
                    _: 1
                  }))
                ], 8, _hoisted_1$1)
              ]),
              _: 1
            }, 8, ["modelValue", "placeholder"])
          ], !0)
        ]),
        createVNode(D, {
          modelValue: v.value,
          "onUpdate:modelValue": S[5] || (S[5] = (I) => v.value = I),
          title: unref(t$1)("页面选择"),
          width: "850px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: withCtx(() => [
            createElementVNode("span", _hoisted_3, [
              createVNode(M, {
                onClick: S[4] || (S[4] = (I) => v.value = !1)
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t$1)("cancel")), 1)
                ]),
                _: 1
              }),
              createVNode(M, {
                type: "primary",
                onClick: y
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t$1)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: withCtx(() => [
            withDirectives((openBlock(), createBlock(T, {
              data: d.data,
              size: "large",
              ref_key: "timeListTableRef",
              ref: m,
              "max-height": "400"
            }, {
              empty: withCtx(() => [
                createElementVNode("span", null, toDisplayString(d.loading ? "" : unref(t$1)("emptyData")), 1)
              ]),
              default: withCtx(() => [
                createVNode(x, { "min-width": "7%" }, {
                  default: withCtx(({ row: I }) => [
                    createVNode($, {
                      modelValue: I.checked,
                      "onUpdate:modelValue": (A) => I.checked = A,
                      onChange: (A) => w(A, I)
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                  ]),
                  _: 1
                }),
                createVNode(x, {
                  prop: "page_title",
                  label: unref(t$1)("页面名称"),
                  "min-width": "25%"
                }, null, 8, ["label"]),
                createVNode(x, {
                  prop: "type_name",
                  label: unref(t$1)("页面类型"),
                  "min-width": "25%"
                }, null, 8, ["label"]),
                createVNode(x, {
                  prop: "url",
                  label: unref(t$1)("页面路径"),
                  "min-width": "25%"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [j, d.loading]
            ]),
            createElementVNode("div", _hoisted_2, [
              createVNode(O, {
                "current-page": d.page,
                "onUpdate:currentPage": S[1] || (S[1] = (I) => d.page = I),
                "page-size": d.limit,
                "onUpdate:pageSize": S[2] || (S[2] = (I) => d.limit = I),
                layout: "total, sizes, prev, pager, next, jumper",
                total: d.total,
                onSizeChange: S[3] || (S[3] = (I) => h()),
                onCurrentChange: h
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
}), index_vue_vue_type_style_index_0_scoped_0e4db2d0_lang = "", index$3 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-0e4db2d0"]]), index$4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: index$3
}, Symbol.toStringTag, { value: "Module" })), geometry = {};
let currentMap = null;
const setMapInstance = (r) => {
  currentMap = r;
}, createCircle = (r, s, i, a) => {
  const c = window.T;
  if (!c)
    return null;
  s.radius = s.radius ?? 1e3, s.center = s.center ?? { lat: r.getCenter().lat, lng: r.getCenter().lng };
  const u = [
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255)
  ], l = {
    color: s.color || `rgba(${u.toString()}, .4)`,
    weight: s.weight || 3,
    opacity: s.opacity || 0.8,
    fillColor: s.fillColor || `rgba(${u.toString()}, .4)`,
    fillOpacity: s.fillOpacity || 0.3
  }, p = new c.Circle(new c.LngLat(s.center.lng, s.center.lat), s.radius, l);
  if (geometry[s.key])
    try {
      geometry[s.key].editTimer && clearTimeout(geometry[s.key].editTimer), r.removeOverLay(geometry[s.key].graphical);
    } catch {
    }
  r.addOverLay(p);
  const d = { ...s };
  let m = { ...d.center }, v = d.radius;
  const f = () => {
    var w;
    p.isEditable() && ((w = geometry[d.key]) != null && w.editTimer && clearTimeout(geometry[d.key].editTimer), geometry[d.key].editTimer = setTimeout(() => {
      const g = p.getCenter(), _ = p.getRadius();
      (g.lng !== m.lng || g.lat !== m.lat) && (d.center = { lat: g.lat, lng: g.lng }, m = { ...d.center }, i && i(d)), _ !== v && (d.radius = _, v = _, i && i(d));
    }, 200));
  }, h = () => {
    a && a(d.key);
  };
  return r.addEventListener("touchend", f), r.addEventListener("mouseup", f), p.addEventListener("click", h), geometry[d.key] = { graphical: p, handleTouchEnd: f, handleClick: h, originalStyle: l }, p;
}, createRectangle = (r, s) => {
  const i = window.T;
  if (!i)
    return null;
  const { lat: a, lng: c } = r.getCenter();
  s.bounds = s.bounds ?? {
    southwest: { lat: a - 5e-3, lng: c - 5e-3 },
    northeast: { lat: a + 5e-3, lng: c + 5e-3 }
  };
  const u = [
    new i.LngLat(s.bounds.southwest.lng, s.bounds.southwest.lat),
    new i.LngLat(s.bounds.northeast.lng, s.bounds.southwest.lat),
    new i.LngLat(s.bounds.northeast.lng, s.bounds.northeast.lat),
    new i.LngLat(s.bounds.southwest.lng, s.bounds.northeast.lat)
  ], l = [
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255)
  ], p = new i.Polygon(u, {
    color: s.color || `rgba(${l.toString()}, .4)`,
    weight: s.weight || 3,
    opacity: s.opacity || 0.8,
    fillColor: s.fillColor || `rgba(${l.toString()}, .4)`,
    fillOpacity: s.fillOpacity || 0.3
  });
  return r.addOverLay(p), geometry[s.key] = { graphical: p }, p;
}, createPolygon = (r, s, i, a) => {
  const c = window.T;
  if (!c)
    return null;
  const { lat: u, lng: l } = r.getCenter();
  s.paths = s.paths ?? [
    { lat: u + 0.01, lng: l + 0.01 },
    { lat: u - 0.01, lng: l + 0.01 },
    { lat: u - 0.01, lng: l - 0.01 },
    { lat: u + 0.01, lng: l - 0.01 }
  ];
  const p = s.paths.map((_) => new c.LngLat(_.lng, _.lat)), d = [
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255)
  ], m = {
    color: s.color || `rgba(${d.toString()}, .4)`,
    weight: s.weight || 3,
    opacity: s.opacity || 0.8,
    fillColor: s.fillColor || `rgba(${d.toString()}, .4)`,
    fillOpacity: s.fillOpacity || 0.3
  }, v = new c.Polygon(p, m);
  if (geometry[s.key])
    try {
      geometry[s.key].editTimer && clearTimeout(geometry[s.key].editTimer), r.removeOverLay(geometry[s.key].graphical);
    } catch {
    }
  r.addOverLay(v);
  let f = JSON.parse(JSON.stringify(s.paths));
  const h = { ...s }, w = () => {
    var _;
    v.isEditable() && ((_ = geometry[h.key]) != null && _.editTimer && clearTimeout(geometry[h.key].editTimer), geometry[h.key].editTimer = setTimeout(() => {
      try {
        const y = v.getLngLats();
        if (Array.isArray(y)) {
          let b = y;
          Array.isArray(y[0]) && (b = y[0]);
          const S = b.map((E) => Array.isArray(E) ? {
            lat: E[1],
            lng: E[0]
          } : {
            lat: E.lat,
            lng: E.lng
          });
          JSON.stringify(S) !== JSON.stringify(f) && (h.paths = S, f = JSON.parse(JSON.stringify(h.paths)), i && i(h));
        } else
          console.error("curLngLats 不是数组:", y);
      } catch (y) {
        console.error("获取多边形路径失败:", y);
      }
    }, 200));
  }, g = () => {
    a && a(h.key);
  };
  return r.addEventListener("touchend", w), r.addEventListener("mouseup", w), v.addEventListener("click", g), geometry[h.key] = { graphical: v, handleTouchEnd: w, handleClick: g, originalStyle: m }, v;
}, deleteGeometry = (r, s) => {
  if (geometry[s])
    try {
      window.T && geometry[s].graphical && (geometry[s].editTimer && clearTimeout(geometry[s].editTimer), geometry[s].handleTouchEnd && (r.removeEventListener("touchend", geometry[s].handleTouchEnd), r.removeEventListener("mouseup", geometry[s].handleTouchEnd)), geometry[s].handleClick && geometry[s].graphical.removeEventListener("click", geometry[s].handleClick), r.removeOverLay(geometry[s].graphical)), delete geometry[s];
    } catch (i) {
      console.warn("删除图形失败:", i);
    }
}, clearAllGeometry = (r) => {
  window.T && (Object.keys(geometry).forEach((i) => {
    geometry[i].editTimer && clearTimeout(geometry[i].editTimer), geometry[i].handleTouchEnd && (r.removeEventListener("touchend", geometry[i].handleTouchEnd), r.removeEventListener("mouseup", geometry[i].handleTouchEnd)), geometry[i].handleClick && geometry[i].graphical.removeEventListener("click", geometry[i].handleClick);
  }), r.clearOverLays()), Object.keys(geometry).forEach((i) => delete geometry[i]);
}, selectGeometry = (r) => {
  var s, i, a;
  if ((s = geometry[r]) != null && s.graphical)
    try {
      deselectAllGeometry(), (a = (i = geometry[r].graphical).setSelected) == null || a.call(i, !0), geometry[r].graphical.enableEdit();
      const c = [
        Math.floor(Math.random() * 255),
        Math.floor(Math.random() * 255),
        Math.floor(Math.random() * 255)
      ];
      geometry[r].graphical.setStyle({
        color: "#1890ff",
        // 选中时的边框颜色
        weight: 2,
        // 选中时的边框宽度
        opacity: 1,
        // 选中时的边框透明度
        fillColor: `rgba(${c.toString()}, .6)`,
        // 选中时的填充颜色
        fillOpacity: 1
        // 选中时的填充透明度
      });
    } catch (c) {
      console.error("选中图形失败:", c);
    }
}, deselectAllGeometry = () => {
  Object.keys(geometry).forEach((r) => {
    var s, i, a, c, u, l, p;
    try {
      (a = (i = (s = geometry[r]) == null ? void 0 : s.graphical) == null ? void 0 : i.setSelected) == null || a.call(i, !1), (l = (u = (c = geometry[r]) == null ? void 0 : c.graphical) == null ? void 0 : u.disableEdit) == null || l.call(u), (p = geometry[r]) != null && p.originalStyle && geometry[r].graphical.setStyle(geometry[r].originalStyle);
    } catch (d) {
      console.warn("取消选中图形失败:", d);
    }
  });
}, createMarker = (r) => {
  const s = window.T;
  if (!s)
    return null;
  const { lat: i, lng: a } = r.getCenter(), c = new s.Marker(new s.LngLat(a, i));
  return r.addOverLay(c), c;
}, latLngToAddress = (r) => new Promise((s, i) => {
  const a = window.T;
  if (!a) {
    i(new Error("天地图服务未加载"));
    return;
  }
  const c = new a.Geocoder(), u = new a.LngLat(r.lng, r.lat);
  c.getLocation(u, (l) => {
    if (l && l.status === "0") {
      const p = l.addressComponent || {};
      let d = "";
      if (l.formattedAddress)
        d = l.formattedAddress;
      else if (l.address)
        d = l.address;
      else {
        const v = [];
        p.road && v.push(p.road), p.address && v.push(p.address), p.poi && v.push(p.poi), d = v.join("");
      }
      const m = {
        location: { lat: r.lat, lng: r.lng },
        address: p ? `${p.province || ""}${p.city || ""}${p.county || ""}` : "",
        formatted_addresses: {
          recommend: d
        },
        address_component: {
          province: p.province || "",
          city: p.city || "",
          district: p.county || "",
          street: p.road || "",
          street_number: p.address || ""
        },
        addressComponent: p,
        formatted_address: d
      };
      s(m);
    } else
      i(new Error((l == null ? void 0 : l.msg) || "地址解析失败"));
  });
}), addressToLatLng = (r) => new Promise((s, i) => {
  const a = window.T;
  if (!a) {
    i(new Error("天地图服务未加载"));
    return;
  }
  new a.Geocoder().getPoint(r.address, (u) => {
    if (u && u.status === "0" && u.location) {
      const l = u.location.lat, p = u.location.lon || u.location.lng;
      l && p ? s({ lat: l, lng: p }) : i(new Error("坐标解析失败"));
    } else
      i(new Error((u == null ? void 0 : u.msg) || "未找到该地址"));
  });
}), _hoisted_1 = ["id"], MAP_INIT_DELAY = 500, MAP_SEARCH_TIMEOUT = 5e3, MAP_SEARCH_INTERVAL = 100, MAP_SEARCH_MAX_ATTEMPTS = 50, _sfc_main$1 = /* @__PURE__ */ defineComponent({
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
  setup(r, { expose: s, emit: i }) {
    const a = r, c = i, u = ref(!0), l = ref(""), p = ref("tianditu");
    let d = null, m = null;
    const v = ref([]), f = () => getMap({
      need_encrypt: !1
    }).then(($) => {
      p.value = $.data.map_type || "tianditu", l.value = p.value === "tianditu" ? $.data.tianditu_map_web_key : $.data.key;
    }).catch(($) => {
      u.value = !1, ElMessage.error(t$1("获取地图配置失败"));
    }), h = () => {
      const $ = document.createElement("script");
      $.src = "https://map.qq.com/api/gljs?libraries=tools,service&v=1.exp&key=" + l.value, document.body.appendChild($), $.onload = () => {
        setTimeout(() => {
          const x = window.TMap;
          if (x) {
            const T = a.longitude ? Number(a.longitude) : 116.397463, O = a.latitude ? Number(a.latitude) : 39.909187, M = new x.LatLng(O, T);
            d = new x.Map(a.containerId, { center: M, zoom: a.zoom }), d.on("tilesloaded", () => u.value = !1), m = createMarker$1(d), a.disabledClickMarker || d.on("click", (D) => {
              const j = D == null ? void 0 : D.latLng;
              if (!j)
                return;
              const I = typeof j.getLat == "function" ? j.getLat() : j.lat, A = typeof j.getLng == "function" ? j.getLng() : j.lng;
              if (I == null || A == null || Number.isNaN(I) || Number.isNaN(A))
                return;
              const L = new x.LatLng(I, A);
              d.setZoom(16), d.setCenter(L), m.updateGeometries({ id: "center", position: L }), nextTick(() => {
                _(I, A);
              });
            }), a.latitude && a.longitude && _(O, T);
          } else
            u.value = !1, ElMessage.error(t$1("腾讯地图加载失败"));
        }, MAP_INIT_DELAY);
      }, $.onerror = () => {
        u.value = !1, ElMessage.error(t$1("腾讯地图脚本加载失败"));
      };
    }, w = () => {
      const $ = document.createElement("script");
      $.src = "https://api.tianditu.gov.cn/api?v=4.0&tk=" + l.value, document.body.appendChild($), $.onload = () => {
        setTimeout(() => {
          const x = window.T;
          if (x) {
            const T = a.longitude ? Number(a.longitude) : 116.397463, O = a.latitude ? Number(a.latitude) : 39.909187;
            d = new x.Map(a.containerId), d.centerAndZoom(new x.LngLat(T, O), a.zoom);
            const M = new x.Control.Zoom();
            d.addControl(M), m = new x.Marker(new x.LngLat(T, O)), d.addOverLay(m), u.value = !1, a.disabledClickMarker || d.addEventListener("click", (D) => {
              const j = D.lnglat;
              if (!j)
                return;
              const I = j.lat, A = j.lng;
              I == null || A == null || Number.isNaN(I) || Number.isNaN(A) || (d.removeOverLay(m), m = new x.Marker(new x.LngLat(A, I)), d.addOverLay(m), d.centerAndZoom(new x.LngLat(A, I), 16), nextTick(() => {
                _(I, A);
              }));
            }), a.latitude && a.longitude && _(O, T);
          } else
            u.value = !1, ElMessage.error(t$1("天地图加载失败"));
        }, MAP_INIT_DELAY);
      }, $.onerror = () => {
        u.value = !1, ElMessage.error(t$1("天地图加载失败，请检查密钥配置"));
      };
    }, g = () => {
      if (!l.value) {
        u.value = !1;
        return;
      }
      d || (p.value === "tencent" ? h() : p.value === "tianditu" && w());
    }, _ = ($, x) => {
      c("update:longitude", String(x)), c("update:latitude", String($)), p.value === "tencent" ? latLngToAddress$1({ mapKey: l.value, lat: $, lng: x }).then(({ message: T, result: O }) => {
        (T == "query ok" || T == "Success") && c("locationChange", { lat: $, lng: x, address: O });
      }) : p.value === "tianditu" && latLngToAddress({ mapKey: l.value, lat: $, lng: x }).then((T) => {
        c("locationChange", { lat: $, lng: x, address: T });
      }).catch((T) => {
        ElMessage.error(T.message || t$1("地址解析失败"));
      });
    }, y = ($, x) => {
      if (!(!d || !m)) {
        if (p.value === "tencent") {
          const T = window.TMap;
          if (!T)
            return;
          const O = new T.LatLng($, x);
          d.setZoom(16), d.setCenter(O), m.updateGeometries({ id: "center", position: O });
        } else if (p.value === "tianditu") {
          const T = window.T;
          if (!T)
            return;
          const O = new T.LngLat(x, $);
          d.removeOverLay(m), m = new T.Marker(O), d.addOverLay(m), d.centerAndZoom(O, 16);
        }
      }
    }, b = ($) => new Promise((x, T) => {
      if (!l.value) {
        T(new Error(t$1("地图配置未加载")));
        return;
      }
      (() => new Promise((M, D) => {
        if (d) {
          M();
          return;
        }
        let j = 0;
        const I = setInterval(() => {
          j++, d ? (clearInterval(I), M()) : j > MAP_SEARCH_MAX_ATTEMPTS && (clearInterval(I), D(new Error(t$1("地图初始化超时"))));
        }, MAP_SEARCH_INTERVAL);
      }))().then(() => {
        if (p.value === "tencent") {
          const M = window.TMap;
          if (!(M != null && M.service)) {
            T(new Error(t$1("腾讯地图服务未加载")));
            return;
          }
          new M.service.Geocoder({ key: l.value }).getLocation({ address: $ }).then((j) => {
            var I;
            if (j.status === 0 && ((I = j.result) != null && I.location)) {
              const A = j.result.location, L = Number(A.lat), N = Number(A.lng);
              y(L, N), x({ lat: L, lng: N });
            } else
              T(new Error(j.message || t$1("未找到该地址")));
          }).catch((j) => {
            T(j);
          });
        } else if (p.value === "tianditu") {
          const M = window.T;
          if (!M) {
            T(new Error(t$1("天地图服务未加载")));
            return;
          }
          new M.Geocoder().getPoint($, (j) => {
            if (j && j.status === "0" && j.location) {
              const I = j.location.lat, A = j.location.lon || j.location.lng;
              I && A ? (y(I, A), x({ lat: I, lng: A })) : T(new Error(t$1("坐标解析失败")));
            } else
              T(new Error((j == null ? void 0 : j.msg) || t$1("未找到该地址")));
          });
        }
      }).catch(T);
    }), S = ($, x = 1e3, T) => {
      if (!d)
        return null;
      const O = (T == null ? void 0 : T.key) || `circle_${Date.now()}`;
      let M = null;
      const D = { key: O, center: $, radius: x, ...T };
      return p.value === "tencent" ? (createCircle$1(d, D, (j) => {
        c("selectChange", j);
      }), M = { key: O, geometriesData: D }) : (M = createCircle(d, D, (j) => {
        c("areaChange", {
          key: j.key,
          type: "circle",
          path: {
            key: j.key,
            center: j.center,
            radius: j.radius
          }
        });
      }, (j) => {
        c("selectChange", j);
      }), M && (M.geometriesData = D)), M && v.value.push(M), M;
    }, P = ($, x) => {
      if (!d)
        return null;
      const T = (x == null ? void 0 : x.key) || `poly_${Date.now()}`;
      let O = null;
      const M = { key: T, paths: $, ...x };
      return p.value === "tencent" ? (createPolygon$1(d, M, (D) => {
        c("selectChange", D);
      }), O = { key: T, geometriesData: M }) : (O = createPolygon(d, M, (D) => {
        c("areaChange", {
          key: D.key,
          type: "polygon",
          path: {
            key: D.key,
            paths: D.paths.map((j) => ({
              lat: j.lat,
              lng: j.lng
            }))
          }
        });
      }, (D) => {
        c("selectChange", D);
      }), O && (O.geometriesData = M)), O && v.value.push(O), O;
    }, E = ($) => {
      if (!d || !$)
        return;
      const x = $.key || "";
      p.value === "tencent" ? deleteGeometry$1(x) : deleteGeometry(d, x);
      const T = v.value.findIndex((O) => O.key === x);
      T > -1 && v.value.splice(T, 1);
    }, C = () => {
      d && (p.value === "tencent" ? v.value.forEach(($) => deleteGeometry$1($.key)) : clearAllGeometry(d), v.value = []);
    }, k = ($) => {
      p.value === "tencent" ? selectGeometry$1($) : selectGeometry($);
    };
    return watch(() => a.selectedKey, ($) => {
      $ && k($);
    }), watch([l, p], ([$, x]) => {
      $ && x && g();
    }), onMounted(() => {
      f();
    }), onBeforeUnmount(() => {
      if (d) {
        try {
          p.value === "tencent" ? d.destroy && d.destroy() : p.value === "tianditu" && (C(), d.clearOverLays && d.clearOverLays());
        } catch {
        }
        d = null, m = null, v.value = [];
      }
    }), s({
      updateLocation: y,
      searchAddress: b,
      addCircle: S,
      addPolygon: P,
      removeOverlay: E,
      clearOverlays: C,
      selectGeometry: k,
      getMap: () => d,
      getMarker: () => m,
      handleLocationChange: _
    }), ($, x) => {
      const T = resolveDirective("loading");
      return withDirectives((openBlock(), createElementBlock("div", {
        id: $.containerId,
        class: normalizeClass($.containerClass),
        style: normalizeStyle($.containerStyle)
      }, null, 14, _hoisted_1)), [
        [T, u.value]
      ]);
    };
  }
}), index$2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$1
}, Symbol.toStringTag, { value: "Module" }));
function camelize(r) {
  return r.replace(/-(\w)/g, function(s, i) {
    return i ? i.toUpperCase() : "";
  });
}
function withInstall(r) {
  return r.install = function(s) {
    var i = r, a = i.name;
    s.component(a, r), s.component(camelize("-" + a), r);
  }, r;
}
var LoadEvent = /* @__PURE__ */ function() {
  function r() {
    this.listeners = {};
  }
  var s = r.prototype;
  return s.on = function(a, c) {
    this.listeners[a] === void 0 && (this.listeners[a] = {
      triggered: !1,
      requested: !1,
      cbs: []
    }), this.listeners[a].triggered && c(), this.listeners[a].cbs.push(c);
  }, s.emit = function(a) {
    this.listeners[a] && (this.listeners[a].triggered = !0, this.listeners[a].cbs.forEach(function(c) {
      return c();
    }));
  }, r;
}();
function debounce(r, s) {
  var i, a = function() {
    for (var u = this, l = arguments.length, p = new Array(l), d = 0; d < l; d++)
      p[d] = arguments[d];
    i && clearTimeout(i), i = setTimeout(function() {
      r.apply(u, p);
    }, s);
  };
  return a.cancel = function() {
    i !== void 0 && clearTimeout(i);
  }, a;
}
function asyncSeries(r) {
  return r.reduce(function(s, i) {
    return s.then(i);
  }, Promise.resolve());
}
function randomString(r) {
  for (var s = "abcdefghijklmnopqrstuvwxyz", i = "", a = 0; a < r; a++)
    i += s.charAt(Math.floor(Math.random() * s.length));
  return i;
}
const _VueUeditorWrap = defineComponent({
  name: "vue-ueditor-wrap",
  props: {
    // 手动设置 UEditor ID
    editorId: String,
    // 常用于表单中 http://fex.baidu.com/ueditor/#start-submit
    name: String,
    modelValue: {
      type: String,
      default: ""
    },
    // http://fex.baidu.com/ueditor/#start-config
    config: Object,
    // 监听富文本内容变化的方式
    mode: {
      type: String,
      default: "observer",
      validator: function r(s) {
        return ["observer", "listener"].indexOf(s) !== -1;
      }
    },
    // MutationObserver 的配置 https://developer.mozilla.org/en-US/docs/Web/API/MutationObserverInit
    observerOptions: {
      type: Object,
      default: function r() {
        return {
          attributes: !0,
          // 是否监听 DOM 元素的属性变化
          attributeFilter: ["src", "style", "type", "name"],
          // 只有在该数组中的属性值的变化才会监听
          characterData: !0,
          // 是否监听文本节点
          childList: !0,
          // 是否监听子节点
          subtree: !0
          // 是否监听后代元素
        };
      }
    },
    // MutationObserver 的回调函数防抖间隔
    observerDebounceTime: {
      type: Number,
      default: 50,
      validator: function r(s) {
        return s >= 20;
      }
    },
    //  SSR 项目，服务端实例化组件时组件内部不会对 UEditor 进行初始化，仅在客户端初始化 UEditor，这个参数设置为 true 可以跳过环境检测，直接初始化
    forceInit: Boolean,
    // 是否在组建销毁时销毁 UEditor 实例
    destroy: {
      type: Boolean,
      default: !0
    },
    // 指定 UEditor 依赖的静态资源，js & css
    editorDependencies: {
      type: Array
    },
    // 检测依赖的静态资源是否加载完成的方法
    editorDependenciesChecker: {
      type: Function
    }
  },
  emits: ["update:modelValue", "before-init", "ready"],
  setup: function r(s, i) {
    var a = i.emit, c = {
      UN_READY: "UN_READY",
      // 尚未初始化
      PENDING: "PENDING",
      // 开始初始化但尚未 ready
      READY: "READY"
      // 初始化完成并已 ready
    }, u = c.UN_READY, l, p, d, m = ref(), v = ["ueditor.config.js", "ueditor.all.min.js"], f = function() {
      return window.UE && window.UE.getEditor && window.UEDITOR_CONFIG && Object.keys(window.UEDITOR_CONFIG).length !== 0;
    }, h = toRef(s, "modelValue");
    window.$loadEventBus || (window.$loadEventBus = new LoadEvent());
    var w = function(k) {
      return new Promise(function($, x) {
        if (window.$loadEventBus.on(k, $), window.$loadEventBus.listeners[k].requested === !1) {
          window.$loadEventBus.listeners[k].requested = !0;
          var T = document.createElement("script");
          T.src = k, T.onload = function() {
            window.$loadEventBus.emit(k);
          }, T.onerror = x, document.getElementsByTagName("head")[0].appendChild(T);
        }
      });
    }, g = function(k) {
      return new Promise(function($, x) {
        if (window.$loadEventBus.on(k, $), window.$loadEventBus.listeners[k].requested === !1) {
          window.$loadEventBus.listeners[k].requested = !0;
          var T = document.createElement("link");
          T.type = "text/css", T.rel = "stylesheet", T.href = k, T.onload = function() {
            window.$loadEventBus.emit(k);
          }, T.onerror = x, document.getElementsByTagName("head")[0].appendChild(T);
        }
      });
    }, _ = function() {
      return new Promise(function(k, $) {
        if (s.editorDependencies && s.editorDependenciesChecker && s.editorDependenciesChecker()) {
          k();
          return;
        }
        if (!s.editorDependencies && f()) {
          k();
          return;
        }
        var x = (s.editorDependencies || v).reduce(function(M, D) {
          var j = /^((https?:)?\/\/)?[-a-zA-Z0-9]+(\.[-a-zA-Z0-9]+)+\//.test(D);
          if (!j) {
            var I;
            D = (((I = s.config) == null ? void 0 : I.UEDITOR_HOME_URL) || "") + D;
          }
          return D.slice(-3) === ".js" ? M.jsLinks.push(D) : D.slice(-4) === ".css" && M.cssLinks.push(D), M;
        }, {
          jsLinks: [],
          cssLinks: []
        }), T = x.jsLinks, O = x.cssLinks;
        Promise.all([
          Promise.all(O.map(function(M) {
            return g(M);
          })),
          // 依次加载依赖的 JS 文件，JS 执行是有顺序要求的，比如 ueditor.all.js 就要晚于 ueditor.config.js 执行
          // 动态创建 script 是先加载完的先执行，所以不可以一次性创建所有资源的引入脚本
          asyncSeries(T.map(function(M) {
            return function() {
              return w(M);
            };
          }))
        ]).then(function() {
          return k();
        }).catch($);
      });
    }, y = function() {
      d = l.getContent(), a("update:modelValue", d);
    }, b = function() {
      l.addListener("contentChange", y);
    }, S = function() {
      l.document.getElementById("baidu_pastebin") || (d = l.getContent(), a("update:modelValue", d));
    }, P = function() {
      p = new MutationObserver(debounce(S, s.observerDebounceTime)), p.observe(l.body, s.observerOptions);
    }, E = function() {
      var k = s.editorId || "editor_" + randomString(8);
      m.value.id = k, a("before-init", k), l = window.UE.getEditor(k, s.config), l.addListener("ready", function() {
        u === c.READY ? l.setContent(s.modelValue) : (u = c.READY, a("ready", l), s.modelValue && l.setContent(s.modelValue)), s.mode === "observer" && window.MutationObserver ? P() : b();
      });
    };
    return watch(h, function(C) {
      u === c.UN_READY ? (u = c.PENDING, (s.forceInit || typeof window < "u") && _().then(function() {
        m.value ? E() : nextTick(function() {
          return E();
        });
      }).catch(function() {
        throw new Error("[vue-ueditor-wrap] UEditor 资源加载失败！请检查资源是否存在，UEDITOR_HOME_URL 是否配置正确！");
      })) : u === c.READY && (C === d || l.setContent(C || ""));
    }, {
      immediate: !0
    }), onDeactivated(function() {
      l && l.removeListener("contentChange", y), p && p.disconnect();
    }), onBeforeUnmount(function() {
      p && p.disconnect && p.disconnect(), s.destroy && l && l.destroy && l.destroy();
    }), function() {
      return createVNode("div", null, [createVNode("div", {
        ref: m,
        name: s.name
      }, null)]);
    };
  }
});
var VueUeditorWrap = withInstall(_VueUeditorWrap);
const VueUeditorWrap$1 = VueUeditorWrap;
var version = "3.0.8";
function install(r) {
  var s = [VueUeditorWrap$1];
  s.forEach(function(i) {
    i.install ? r.use(i) : i.name && r.component(i.name, i);
  });
}
const index$1 = {
  install,
  version
}, _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: {
    modelValue: {
      type: String,
      default: ""
    },
    mode: {
      type: String,
      default: "simple"
    },
    height: {
      type: Number,
      default: 600
    }
  },
  emits: ["update:modelValue", "handleBlur"],
  setup(r, { emit: s }) {
    const i = ref(), a = r, c = s, u = ref(null), l = ref(null), p = computed({
      get() {
        return a.modelValue;
      },
      set(y) {
        c("update:modelValue", y);
      }
    });
    let d = null;
    const m = {};
    m[envConfig.VITE_REQUEST_HEADER_TOKEN_KEY] = getToken(), m[envConfig.VITE_REQUEST_HEADER_SITEID_KEY] = storage.get("siteId") || 0;
    const v = envConfig.VITE_APP_BASE_URL || "/adminapi/", f = v.endsWith("/") ? v : `${v}/`, h = ref({
      debug: !1,
      UEDITOR_HOME_URL: "/admin/ueditor/",
      UEDITOR_CORS_URL: location.origin + "/admin/ueditor/",
      serverUrl: `${f}sys/ueditor`,
      serverHeaders: m,
      // 编辑器不自动被内容撑高
      autoHeightEnabled: !1,
      // 初始容器高度
      initialFrameHeight: a.height,
      // 初始容器宽度
      initialFrameWidth: "100%",
      wordCount: !0,
      toolbarCallback: function(y, b) {
        switch (d = b, y) {
          case "insertimage":
            return u.value.showDialog = !0, !0;
          case "insertvideo":
            return l.value.showDialog = !0, !0;
        }
      }
    }), w = (y) => {
      y.addListener("blur", () => {
        const S = y.getContent();
        c("update:modelValue", S), c("handleBlur", S);
      }), y.addListener("fullscreenchanged", (S, P) => {
        const E = y.ui.getDom();
        P ? E.classList.add("edui-fullscreen") : E.classList.remove("edui-fullscreen"), console.log("全屏切换", P);
      });
      const b = y.getContentLength;
      y.getContentLength = function() {
        return y.getContent().replace(/[\s\u3000]+/g, "").length;
      };
    }, g = (y) => {
      y.forEach((b) => {
        d == null || d.execCommand("insertHtml", `<img src="${img(b.url)}">`);
      });
    }, _ = (y) => {
      d == null || d.execCommand("insertHtml", `<video src="${img(y.url)}">`);
    };
    return (y, b) => {
      const S = resolveComponent("upload-attachment");
      return openBlock(), createElementBlock(Fragment, null, [
        createVNode(S, {
          type: "image",
          ref_key: "imageRef",
          ref: u,
          limit: "",
          onConfirm: g
        }, null, 512),
        createVNode(S, {
          type: "video",
          ref_key: "videoRef",
          ref: l,
          onConfirm: _
        }, null, 512),
        createVNode(unref(VueUeditorWrap$1), {
          modelValue: p.value,
          "onUpdate:modelValue": b[0] || (b[0] = (P) => p.value = P),
          config: h.value,
          editorDependencies: ["ueditor.config.js", "ueditor.all.js"],
          ref_key: "editorRef",
          ref: i,
          mode: "observer",
          onReady: w
        }, null, 8, ["modelValue", "config", "editorDependencies"])
      ], 64);
    };
  }
}), index = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main
}, Symbol.toStringTag, { value: "Module" }));
export {
  addVersion$1 as $,
  getUserList$1 as A,
  lockUser as B,
  unlockUser as C,
  deleteUser$1 as D,
  allRole as E,
  getAllUserList as F,
  editUser$1 as G,
  addUser$1 as H,
  deepClone as I,
  getUserInfo$1 as J,
  getAliappConfig as K,
  getAliappStatic as L,
  useClipboard as M,
  setAliappConfig as N,
  getWechatConfig as O,
  getWxoplatform as P,
  getAuthorizationUrl as Q,
  getAppConfig as R,
  setAppConfig as S,
  getVersionList$1 as T,
  deleteVersion$1 as U,
  releaseVersion as V,
  getBuildLog as W,
  getAppType as X,
  getAppPlatform as Y,
  editVersion$1 as Z,
  _export_sfc as _,
  getShowApp as a,
  getBatchAcquisition as a$,
  getVersionInfo$1 as a0,
  generateSingCert as a1,
  getH5Config as a2,
  getUrl as a3,
  setH5Config as a4,
  getPcConfig as a5,
  setPcConfig as a6,
  getWeappConfig as a7,
  cancelAuthorization as a8,
  getWeappPreview as a9,
  setWeappDomain as aA,
  setWeappPrivacySetting as aB,
  getWeappPrivacySetting as aC,
  setWeappConfig as aD,
  getTemplateList$1 as aE,
  getBatchAcquisition$1 as aF,
  editNoticeStatus as aG,
  strByteLength as aH,
  isUrl as aI,
  envConfig as aJ,
  getToken as aK,
  getMediaList as aL,
  syncNews as aM,
  getWechatStatic as aN,
  editWechatConfig as aO,
  getKeywordsReplyInfo as aP,
  editKeywordsReply as aQ,
  addKeywordsReply as aR,
  getWechatMenu as aS,
  editWechatMenu as aT,
  getDefaultReply as aU,
  getSubscribeReply as aV,
  delKeywordsReply as aW,
  setSubscribeReply as aX,
  setDefaultReply as aY,
  getKeywordsReplyList as aZ,
  getTemplateList as a_,
  getWeappVersionList as aa,
  setWeappVersion as ab,
  getWeappUploadLog as ac,
  undoAudit as ad,
  siteWeappCommit as ae,
  CLOUD_COMPILE_BASE_URL as af,
  fetchWeappUploadLog as ag,
  clearCloudBuildTask as ah,
  getCloudBuildSseUrl as ai,
  startServerDownload as aj,
  getSseBuildLog as ak,
  getCloudBuildTask as al,
  getCloudBuildLog as am,
  preBuildCheck as an,
  cloudBuild as ao,
  request as ap,
  clearUpgradeTask as aq,
  getUpgradeTask as ar,
  executeUpgrade as as,
  preUpgradeCheck as at,
  upgradeAddon as au,
  getUpgradeContent as av,
  upgradeUserOperate as aw,
  getUserInfo$2 as ax,
  setUserInfo as ay,
  Test as az,
  getLogList as b,
  getAccountList as b$,
  setDictData as b0,
  getDictInfo as b1,
  editDict as b2,
  addDict as b3,
  getDictList as b4,
  deleteDict as b5,
  Sortable as b6,
  getDiyPageListByCarouselSearch as b7,
  getDiyBottomList as b8,
  editTheme as b9,
  timeTurnTimeStamp as bA,
  filterDigit as bB,
  getDiyFormSelectPageList as bC,
  getFormType as bD,
  filterNumber as bE,
  getFormSubmitConfig as bF,
  editDiyFormSubmitConfig as bG,
  getMemberLabelAll as bH,
  getMemberLevelAll as bI,
  getFormWriteConfig as bJ,
  editDiyFormWriteConfig as bK,
  initPage as bL,
  getDiyTemplatePages as bM,
  editDiyForm as bN,
  addDiyForm as bO,
  editFormStatus as bP,
  getDiyFormPageList as bQ,
  copyForm as bR,
  deleteDiyForm as bS,
  editDiyFormShare as bT,
  getDiyFormFieldsList as bU,
  getDiyFormFieldStat as bV,
  getFormRecordsInfo as bW,
  deleteFormRecords as bX,
  getFormRecords as bY,
  getFormRecordsMember as bZ,
  getQrcode as b_,
  addTheme as ba,
  getDefaultTheme as bb,
  deleteTheme as bc,
  setDiyTheme as bd,
  initPage$1 as be,
  getDiyTemplatePages$1 as bf,
  editDiyPage as bg,
  addDiyPage as bh,
  getDecoratePage as bi,
  changeTemplate as bj,
  getApps$1 as bk,
  getTablePageStorage as bl,
  getDiyTemplate$1 as bm,
  getDiyPageList as bn,
  setTablePageStorage as bo,
  setUseDiyPage as bp,
  copyDiy$1 as bq,
  deleteDiyPage as br,
  editDiyPageShare as bs,
  getDiyRouteAppList as bt,
  getDiyRouteList as bu,
  getDiyRouteInfo as bv,
  editDiyRouteShare as bw,
  getDiyBottomConfig as bx,
  setDiyBottomConfig as by,
  getDiyTheme as bz,
  getLogInfo as c,
  adjustBalance as c$,
  getAccountType as c0,
  getAccountStat as c1,
  getCashOutStatusList as c2,
  getCashOutStat as c3,
  getTransfertype as c4,
  getCashOutList as c5,
  memberTransfer as c6,
  getCashOutDetail as c7,
  memberAudit as c8,
  memberCancel as c9,
  getSignConfig as cA,
  getMemberGiftsContent as cB,
  setSignConfig as cC,
  getMemberSignList as cD,
  getVerifierList as cE,
  getVerifyInfo as cF,
  deleteVerifier as cG,
  editVerifier as cH,
  addVerifier as cI,
  getMemberList as cJ,
  getVerifyTypeList as cK,
  getVerifyRecord as cL,
  getVerifierSelect as cM,
  getVerifyDetailInfo as cN,
  verify as cO,
  getChangeTypeList as cP,
  getBalanceList as cQ,
  getMoneyList as cR,
  getBalanceSum as cS,
  getBalanceStatus as cT,
  getAccountType$2 as cU,
  getCommissionSum as cV,
  getCommissionList as cW,
  getMemberNo as cX,
  addMember as cY,
  getMemberInfo as cZ,
  adjustPoint as c_,
  memberRemark as ca,
  memberCheck as cb,
  getRefundType as cc,
  getPayRefundInfo as cd,
  getRefundTransfer as ce,
  getPayAuditList as cf,
  payAuditPass as cg,
  payAuditRefuse as ch,
  getPayDetail as ci,
  getRefundStatus as cj,
  getPayRefundPages as ck,
  getWebCopyright as cl,
  useSystemStore as cm,
  getSiteGroup as cn,
  getHomeSite as co,
  createSite as cp,
  findFirstValidRoute as cq,
  getStatInfo as cr,
  deleteAddonDevelop as cs,
  getAuthorizationResult as ct,
  getLoginConfig$1 as cu,
  ADMIN_ROUTE as cv,
  SITE_ROUTE as cw,
  guid as cx,
  getGiftDict as cy,
  getVerifyDetail as cz,
  getMenus as d,
  resetPassword as d$,
  editMemberDetail as d0,
  memberBatchModify as d1,
  updateMemberLabel as d2,
  addMemberLabel as d3,
  getMemberLabelInfo as d4,
  getBenefitsDict as d5,
  getGrowthList as d6,
  getMemberLabelList as d7,
  deleteMemberLabel as d8,
  getMemberLevelPageList as d9,
  addPrinter as dA,
  getPrinterPageList as dB,
  modifyPrinterStatus as dC,
  deletePrinter as dD,
  testPrint as dE,
  refreshPrinterToken as dF,
  getPrinterTemplateInfo as dG,
  editPrinterTemplate as dH,
  addPrinterTemplate as dI,
  getPrinterTemplatePageList as dJ,
  deletePrinterTemplate as dK,
  getConfigLogin as dL,
  setConfigLogin as dM,
  getAgreementList as dN,
  useTabbarStore$1 as dO,
  getAgreementInfo as dP,
  editAgreement as dQ,
  getCashOutConfig as dR,
  setCashOutConfig as dS,
  editNotice as dT,
  editSms as dU,
  getSmsInfo as dV,
  loginAccount as dW,
  getSmsSignConfig as dX,
  registerAccount as dY,
  getSmsCaptcha as dZ,
  getSmsSend as d_,
  deleteMemberLevel as da,
  getMemberLevelInfo as db,
  updateMemberLevel as dc,
  addMemberLevel as dd,
  getRegisterChannelType as de,
  deleteMember as df,
  editMemberStatus as dg,
  getPointSum as dh,
  getPointList as di,
  initPoster as dj,
  getPosterTemplate as dk,
  editPoster as dl,
  addPoster as dm,
  getPreviewPoster as dn,
  getPosterType as dp,
  getPosterPageList as dq,
  modifyPosterStatus as dr,
  modifyPosterDefault as ds,
  deletePoster as dt,
  checkImagick as du,
  getPrinterBrand as dv,
  getPrinterTemplateList as dw,
  getPrinterType as dx,
  getPrinterInfo as dy,
  editPrinter as dz,
  deleteMenu as e,
  getPointRuleConfig as e$,
  getSmsPackagesList as e0,
  calculateOrderPay as e1,
  smsOrderCreate as e2,
  getOrderPayInfo as e3,
  getSmsOrdersList as e4,
  getOrderInfo as e5,
  timeStampTurnTime as e6,
  getSmsSendList as e7,
  addSign as e8,
  getSignList as e9,
  getMap as eA,
  setMap as eB,
  getMemberConfig as eC,
  getDiyFormList as eD,
  setMemberConfig as eE,
  getNoticeList as eF,
  getBindInfo as eG,
  getWechatAuthUrl as eH,
  getWeappAuthUrl$1 as eI,
  cancelBind as eJ,
  sendSms as eK,
  bindSms as eL,
  getNoticeLog as eM,
  getAuthRecord as eN,
  getWeappLastCommitRecord as eO,
  delVersion as eP,
  weappCommit as eQ,
  getWeappCommitRecord as eR,
  getSiteGroupCommitRecord as eS,
  syncSiteWeapp as eT,
  getStatic as eU,
  getConfig as eV,
  editConfig as eW,
  getAllPayType as eX,
  getPayConfigList as eY,
  setPatConfig as eZ,
  getPointRuleDict as e_,
  deleteSign as ea,
  getTemplateList$2 as eb,
  templateSync as ec,
  clearTemplate as ed,
  getTemplateReportConfig as ee,
  getreportTemplateInfo as ef,
  reportTemplate as eg,
  editStorage as eh,
  getStorageInfo as ei,
  getCopyright as ej,
  setCopyright as ek,
  getDeveloperToken as el,
  setDeveloperToken as em,
  getExportStatusList as en,
  getExportKeyList as eo,
  getExportList as ep,
  deleteExport as eq,
  getGrowthRuleDict as er,
  getGrowthRuleConfig as es,
  setGrowthRuleConfig as et,
  getLayout as eu,
  getThemecolor as ev,
  setThemecolor as ew,
  setLayout as ex,
  getLoginConfig as ey,
  setLoginConfig as ez,
  getRoleList as f,
  editAttachmentCategory as f$,
  setPointRuleConfig as f0,
  getSmsList as f1,
  getAccountIsLogin as f2,
  getAccountInfo$2 as f3,
  enableNiusms as f4,
  editAccount as f5,
  getOrderPayStatus as f6,
  getSmsLog as f7,
  getStorageList as f8,
  getWebsite as f9,
  addSiteGroup as fA,
  getsiteCaptcha as fB,
  getSiteAllowChange as fC,
  putSiteAllowChange as fD,
  getStatusList as fE,
  getSiteList as fF,
  closeSite as fG,
  openSite as fH,
  deleteSite as fI,
  initSite as fJ,
  getUserList as fK,
  deleteUser as fL,
  getUserSiteGroupAll as fM,
  getUserCreateSiteLimit as fN,
  delUserCreateSiteLimit as fO,
  getAddontype as fP,
  getAddonDevelopInfo as fQ,
  getAddonKeyBlackList as fR,
  getAddonList as fS,
  getAddonDevelopCheck as fT,
  editAddonDevelop as fU,
  addAddonDevelop as fV,
  addonDevelopBuild as fW,
  addonDevelopDownload as fX,
  getAttachmentCategoryList as fY,
  getAttachmentList as fZ,
  addAttachmentCategory as f_,
  getService as fa,
  setWebsite as fb,
  getTransferInfo as fc,
  setTransferInfo as fd,
  getTransferScene as fe,
  setSceneId as ff,
  setTradeScene as fg,
  getVersionList as fh,
  editVersion as fi,
  addVersion as fj,
  deleteVersion as fk,
  editUserCreateSiteLimit as fl,
  addUserCreateSiteLimit as fm,
  getUserCreateSiteLimitInfo as fn,
  getUserListSelect as fo,
  getSiteGroupAll as fp,
  getSiteInfo as fq,
  editSite as fr,
  addSite as fs,
  getUserInfo as ft,
  editUser as fu,
  addUser as fv,
  getSiteGroupList as fw,
  deleteSiteGroup as fx,
  getSiteGroupInfo as fy,
  editSiteGroup as fz,
  getVersions as g,
  loadCLodop as g$,
  deleteAttachmentCategory as g0,
  deleteAttachment as g1,
  moveAttachment as g2,
  getBackupRecords as g3,
  manualBackup as g4,
  performBackupTasks as g5,
  checkDirExist as g6,
  checkPermission as g7,
  restoreUpgradeBackup as g8,
  performRecoveryTasks as g9,
  addCron as gA,
  deleteCron as gB,
  doCron as gC,
  resetCron as gD,
  getCronLogList as gE,
  deleteCronLog as gF,
  clearCronLog as gG,
  clearCache as gH,
  getUpgradeRecords as gI,
  delUpgradeRecords as gJ,
  getLink as gK,
  exportDataCheck as gL,
  exportData as gM,
  getDefaultExportFromCjs as gN,
  commonjsGlobal as gO,
  getAreaListByPid as gP,
  getAugmentedNamespace as gQ,
  useAppStore as gR,
  useDark as gS,
  useToggle as gT,
  setThemeColor as gU,
  language as gV,
  formatRouters as gW,
  getShowSpecialMenu as gX,
  useFullscreen as gY,
  coreVueModules as gZ,
  resolveAsyncComponent as g_,
  modifyBackupRemark as ga,
  deleteRecords as gb,
  connectTest as gc,
  setLocalUrl as gd,
  getLocalUrl as ge,
  generateTable as gf,
  addGenerateTable as gg,
  getGeneratorAllModel as gh,
  getGeneratorTableColumn as gi,
  getGeneratorModelTableColumn as gj,
  getDictAll as gk,
  useTemplateRefsList as gl,
  getGenerateTableInfo as gm,
  getMenuByTypeDir as gn,
  editGenerateTable as go,
  generatorCheckFile as gp,
  generateCreate as gq,
  getGenerateTableList as gr,
  deleteGenerateTable as gs,
  generatePreview as gt,
  getSystem as gu,
  getCronTemplate as gv,
  getCronDateType as gw,
  getWeek as gx,
  getCronList as gy,
  editCron as gz,
  deleteRole as h,
  _sfc_main$1 as h$,
  getLodop as h0,
  login as h1,
  logout as h2,
  getAuthMenus as h3,
  getSiteInfo$1 as h4,
  getCloudBuildQueuePosition as h5,
  getCloudCompileLocalUrl as h6,
  setCloudCompileLocalUrl as h7,
  addDictData as h8,
  useDictionary as h9,
  getSiteAddons as hA,
  getAccountInfo as hB,
  getSiteStatInfo as hC,
  getInfo as hD,
  getWebConfig as hE,
  getAuthMenu as hF,
  getEnv as hG,
  getAreatree as hH,
  getAddressInfo as hI,
  getContraryAddress as hJ,
  getAreaByCode as hK,
  getPayConfig as hL,
  setPayConfig as hM,
  getCronInfo as hN,
  getChannelType as hO,
  getSceneDomain as hP,
  clearSchemaCache as hQ,
  getAppMange as hR,
  getWebsiteLayout as hS,
  checkJobStatus as hT,
  checkUsernameIsExist as hU,
  uploadVersion as hV,
  getIsTradeManaged as hW,
  getWeappAuthUrl as hX,
  getVersionInfo as hY,
  index$5 as hZ,
  index$3 as h_,
  getDiyList as ha,
  getDiyPageInfo as hb,
  getPageLink as hc,
  getDiyFormInfo as hd,
  getDiyFormQrcode as he,
  getDiyTemplate as hf,
  getApps as hg,
  copyDiy as hh,
  getRegisterType as hi,
  getMemberBenefitsContent as hj,
  getMemberAddress as hk,
  addMemberAddress as hl,
  editMemberAddress as hm,
  getNoticeInfo as hn,
  getAccountList$1 as ho,
  getAccountStat$1 as hp,
  getPayList as hq,
  pay as hr,
  getFriendsPay as hs,
  getAccountInfo$1 as ht,
  getAccountType$1 as hu,
  getPosterList as hv,
  getPosterInfo as hw,
  getPosterGenerate as hx,
  getPrinterList as hy,
  printTicket as hz,
  img as i,
  _sfc_main as i0,
  useElementIcon as i1,
  setWindowTitle as i2,
  setToken as i3,
  removeToken as i4,
  assetImg as i5,
  urlToRouteRaw as i6,
  moneyFormat as i7,
  getCurrentDataTime as i8,
  filterSpecial as i9,
  filterBlank as ia,
  distance as ib,
  getImageDimensions as ic,
  createCircle$1 as id,
  createPolygon$1 as ie,
  deleteGeometry$1 as ig,
  clearAllGeometry$1 as ih,
  setMapInstance$1 as ii,
  selectGeometry$1 as ij,
  deselectAllGeometry$1 as ik,
  createMarker$1 as il,
  latLngToAddress$1 as im,
  addressToLatLng$1 as io,
  index$9 as ip,
  index$8 as iq,
  addonLoader as ir,
  index$6 as is,
  index$4 as it,
  index$2 as iu,
  index as iv,
  modifyRoleStatus as j,
  getSiteMenus as k,
  logDestroy as l,
  menuRefresh as m,
  debounce$1 as n,
  editRole as o,
  addRole as p,
  getRoleInfo as q,
  getAddonDevelop as r,
  storage as s,
  t$1 as t,
  useUserStore as u,
  getSystemMenu as v,
  getAddonMenu as w,
  editMenu as x,
  addMenu as y,
  getMenuInfo as z
};
