import { defineStore as o } from "pinia";
import { storage as a } from "/admin/assets/shared/core-shared.js";
import { c as i } from "./index-271a705a.js";
import { getWebConfig as r, getWebsiteLayout as n } from "/admin/assets/shared/core-shared.js";
const t = a.get("theme") ?? {}, m = o("system", {
  state: () => ({
    menuIsCollapse: !1,
    menuDrawer: !1,
    dark: t.dark ?? !1,
    theme: t.theme ?? "#273de3",
    sidebar: t.sidebar ?? "oneType",
    lang: a.get("lang") ?? "zh-cn",
    sidebarStyle: t.sidebarStyle ?? "threeType",
    currHeadMenuName: "",
    website: {},
    layoutConfig: {},
    tab: a.get("tab") ?? !1
  }),
  actions: {
    setHeadMenu(e) {
      this.currHeadMenuName = e;
    },
    setTheme(e, s) {
      this[e] = s, t[e] = s, a.set({ key: "theme", data: t });
    },
    toggleMenuCollapse(e) {
      this.menuIsCollapse = e, a.set({ key: "menuiscollapse", data: e }), i("--aside-width").value = e ? "calc(var(--el-menu-icon-width) + var(--el-menu-base-level-padding) * 2)" : "210px";
    },
    async getWebsiteInfo() {
      await r().then(({ data: e }) => {
        this.website = e;
      }).catch(() => {
      });
    },
    async getWebsiteLayout() {
      await n().then(({ data: e }) => {
        this.layoutConfig = e;
      }).catch(() => {
      });
    }
  }
}), d = m;
export {
  d as u
};
