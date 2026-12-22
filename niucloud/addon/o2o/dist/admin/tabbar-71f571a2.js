import { defineStore as s } from "pinia";
import { u as n } from "./system-749914b1.js";
const m = s("tabbar", {
  state: () => ({
    curr: "",
    tabs: {}
  }),
  actions: {
    addTab(t) {
      var a;
      if (!(t.meta && t.meta.type != 1)) {
        if (this.tabs[t.name]) {
          this.tabs[t.name].query = t.query || {};
          return;
        }
        this.tabs[t.name] = {
          path: t.path,
          title: t.meta ? t.meta.title : "",
          name: t.name,
          query: t.query || {},
          componentName: (a = t.matched.at(-1)) == null ? void 0 : a.components.default.__name
        };
      }
    },
    removeTab(t) {
      delete this.tabs[t];
    },
    clearTab() {
      this.tabs = {};
    }
  },
  getters: {
    tabLength: (t) => Object.keys(t.tabs).length,
    tabNames: (t) => {
      const a = [];
      return n().tab && Object.keys(t.tabs).forEach((e) => {
        a.push(t.tabs[e].componentName);
      }), a;
    }
  }
}), c = m;
export {
  c as u
};
