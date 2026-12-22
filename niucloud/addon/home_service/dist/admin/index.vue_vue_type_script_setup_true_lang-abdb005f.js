import { _ as H } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { defineComponent as A, ref as D, toRef as j, watch as N, nextTick as P, onDeactivated as Y, onBeforeUnmount as F, createVNode as C, computed as x, openBlock as M, createElementBlock as k, Fragment as q, unref as G } from "vue";
import { getToken as W, img as O } from "/admin/assets/shared/core-shared.js";
import { storage as z } from "/admin/assets/shared/core-shared.js";
import { config as I } from "/admin/assets/shared/core-shared.js";
function K(n) {
  return n.replace(/-(\w)/g, function(e, o) {
    return o ? o.toUpperCase() : "";
  });
}
function Q(n) {
  return n.install = function(e) {
    var o = n, t = o.name;
    e.component(t, n), e.component(K("-" + t), n);
  }, n;
}
var Z = /* @__PURE__ */ function() {
  function n() {
    this.listeners = {};
  }
  var e = n.prototype;
  return e.on = function(t, d) {
    this.listeners[t] === void 0 && (this.listeners[t] = {
      triggered: !1,
      requested: !1,
      cbs: []
    }), this.listeners[t].triggered && d(), this.listeners[t].cbs.push(d);
  }, e.emit = function(t) {
    this.listeners[t] && (this.listeners[t].triggered = !0, this.listeners[t].cbs.forEach(function(d) {
      return d();
    }));
  }, n;
}();
function J(n, e) {
  var o, t = function() {
    for (var m = this, r = arguments.length, s = new Array(r), u = 0; u < r; u++)
      s[u] = arguments[u];
    o && clearTimeout(o), o = setTimeout(function() {
      n.apply(m, s);
    }, e);
  };
  return t.cancel = function() {
    o !== void 0 && clearTimeout(o);
  }, t;
}
function X(n) {
  return n.reduce(function(e, o) {
    return e.then(o);
  }, Promise.resolve());
}
function ee(n) {
  for (var e = "abcdefghijklmnopqrstuvwxyz", o = "", t = 0; t < n; t++)
    o += e.charAt(Math.floor(Math.random() * e.length));
  return o;
}
const te = A({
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
      validator: function(e) {
        return ["observer", "listener"].indexOf(e) !== -1;
      }
    },
    // MutationObserver 的配置 https://developer.mozilla.org/en-US/docs/Web/API/MutationObserverInit
    observerOptions: {
      type: Object,
      default: function() {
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
      validator: function(e) {
        return e >= 20;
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
  setup: function(e, o) {
    var t = o.emit, d = {
      UN_READY: "UN_READY",
      // 尚未初始化
      PENDING: "PENDING",
      // 开始初始化但尚未 ready
      READY: "READY"
      // 初始化完成并已 ready
    }, m = d.UN_READY, r, s, u, v = D(), b = ["ueditor.config.js", "ueditor.all.min.js"], y = function() {
      return window.UE && window.UE.getEditor && window.UEDITOR_CONFIG && Object.keys(window.UEDITOR_CONFIG).length !== 0;
    }, R = j(e, "modelValue");
    window.$loadEventBus || (window.$loadEventBus = new Z());
    var U = function(a) {
      return new Promise(function(_, p) {
        if (window.$loadEventBus.on(a, _), window.$loadEventBus.listeners[a].requested === !1) {
          window.$loadEventBus.listeners[a].requested = !0;
          var c = document.createElement("script");
          c.src = a, c.onload = function() {
            window.$loadEventBus.emit(a);
          }, c.onerror = p, document.getElementsByTagName("head")[0].appendChild(c);
        }
      });
    }, L = function(a) {
      return new Promise(function(_, p) {
        if (window.$loadEventBus.on(a, _), window.$loadEventBus.listeners[a].requested === !1) {
          window.$loadEventBus.listeners[a].requested = !0;
          var c = document.createElement("link");
          c.type = "text/css", c.rel = "stylesheet", c.href = a, c.onload = function() {
            window.$loadEventBus.emit(a);
          }, c.onerror = p, document.getElementsByTagName("head")[0].appendChild(c);
        }
      });
    }, V = function() {
      return new Promise(function(a, _) {
        if (e.editorDependencies && e.editorDependenciesChecker && e.editorDependenciesChecker()) {
          a();
          return;
        }
        if (!e.editorDependencies && y()) {
          a();
          return;
        }
        var p = (e.editorDependencies || b).reduce(function(h, E) {
          var $ = /^((https?:)?\/\/)?[-a-zA-Z0-9]+(\.[-a-zA-Z0-9]+)+\//.test(E);
          if (!$) {
            var B;
            E = (((B = e.config) == null ? void 0 : B.UEDITOR_HOME_URL) || "") + E;
          }
          return E.slice(-3) === ".js" ? h.jsLinks.push(E) : E.slice(-4) === ".css" && h.cssLinks.push(E), h;
        }, {
          jsLinks: [],
          cssLinks: []
        }), c = p.jsLinks, S = p.cssLinks;
        Promise.all([
          Promise.all(S.map(function(h) {
            return L(h);
          })),
          // 依次加载依赖的 JS 文件，JS 执行是有顺序要求的，比如 ueditor.all.js 就要晚于 ueditor.config.js 执行
          // 动态创建 script 是先加载完的先执行，所以不可以一次性创建所有资源的引入脚本
          X(c.map(function(h) {
            return function() {
              return U(h);
            };
          }))
        ]).then(function() {
          return a();
        }).catch(_);
      });
    }, i = function() {
      u = r.getContent(), t("update:modelValue", u);
    }, l = function() {
      r.addListener("contentChange", i);
    }, g = function() {
      r.document.getElementById("baidu_pastebin") || (u = r.getContent(), t("update:modelValue", u));
    }, w = function() {
      s = new MutationObserver(J(g, e.observerDebounceTime)), s.observe(r.body, e.observerOptions);
    }, T = function() {
      var a = e.editorId || "editor_" + ee(8);
      v.value.id = a, t("before-init", a), r = window.UE.getEditor(a, e.config), r.addListener("ready", function() {
        m === d.READY ? r.setContent(e.modelValue) : (m = d.READY, t("ready", r), e.modelValue && r.setContent(e.modelValue)), e.mode === "observer" && window.MutationObserver ? w() : l();
      });
    };
    return N(R, function(f) {
      m === d.UN_READY ? (m = d.PENDING, (e.forceInit || typeof window < "u") && V().then(function() {
        v.value ? T() : P(function() {
          return T();
        });
      }).catch(function() {
        throw new Error("[vue-ueditor-wrap] UEditor 资源加载失败！请检查资源是否存在，UEDITOR_HOME_URL 是否配置正确！");
      })) : m === d.READY && (f === u || r.setContent(f || ""));
    }, {
      immediate: !0
    }), Y(function() {
      r && r.removeListener("contentChange", i), s && s.disconnect();
    }), F(function() {
      s && s.disconnect && s.disconnect(), e.destroy && r && r.destroy && r.destroy();
    }), function() {
      return C("div", null, [C("div", {
        ref: v,
        name: e.name
      }, null)]);
    };
  }
});
var ne = Q(te);
const re = ne, se = /* @__PURE__ */ A({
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
  setup(n, { emit: e }) {
    const o = D(), t = n, d = e, m = D(null), r = D(null), s = x({
      get() {
        return t.modelValue;
      },
      set(i) {
        d("update:modelValue", i);
      }
    });
    let u = null;
    const v = {};
    v[I.VITE_REQUEST_HEADER_TOKEN_KEY] = W(), v[I.VITE_REQUEST_HEADER_SITEID_KEY] = z.get("siteId") || 0;
    const b = I.VITE_APP_BASE_URL || "/adminapi/", y = b.endsWith("/") ? b : `${b}/`, R = D({
      debug: !1,
      UEDITOR_HOME_URL: "/admin/ueditor/",
      UEDITOR_CORS_URL: location.origin + "/admin/ueditor/",
      serverUrl: `${y}sys/ueditor`,
      serverHeaders: v,
      // 编辑器不自动被内容撑高
      autoHeightEnabled: !1,
      // 初始容器高度
      initialFrameHeight: t.height,
      // 初始容器宽度
      initialFrameWidth: "100%",
      wordCount: !0,
      toolbarCallback: function(i, l) {
        switch (u = l, i) {
          case "insertimage":
            return m.value.showDialog = !0, !0;
          case "insertvideo":
            return r.value.showDialog = !0, !0;
        }
      }
    }), U = (i) => {
      i.addListener("blur", () => {
        const l = i.getContent();
        d("update:modelValue", l), d("handleBlur", l);
      }), i.addListener("fullscreenchanged", (l, g) => {
        const w = i.ui.getDom();
        g ? w.classList.add("edui-fullscreen") : w.classList.remove("edui-fullscreen"), console.log("全屏切换", g);
      }), i.getContentLength, i.getContentLength = function() {
        return i.getContent().replace(/[\s\u3000]+/g, "").length;
      };
    }, L = (i) => {
      i.forEach((l) => {
        u == null || u.execCommand("insertHtml", `<img src="${O(l.url)}">`);
      });
    }, V = (i) => {
      u == null || u.execCommand("insertHtml", `<video src="${O(i.url)}">`);
    };
    return (i, l) => {
      const g = H;
      return M(), k(q, null, [
        C(g, {
          type: "image",
          ref_key: "imageRef",
          ref: m,
          limit: "",
          onConfirm: L
        }, null, 512),
        C(g, {
          type: "video",
          ref_key: "videoRef",
          ref: r,
          onConfirm: V
        }, null, 512),
        C(G(re), {
          modelValue: s.value,
          "onUpdate:modelValue": l[0] || (l[0] = (w) => s.value = w),
          config: R.value,
          editorDependencies: ["ueditor.config.js", "ueditor.all.js"],
          ref_key: "editorRef",
          ref: o,
          mode: "observer",
          onReady: U
        }, null, 8, ["modelValue", "config", "editorDependencies"])
      ], 64);
    };
  }
});
export {
  se as _
};
