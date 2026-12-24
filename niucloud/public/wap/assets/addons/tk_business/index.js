const windi = "";
function registerAddonModule(addonKey2, mod) {
  if (!addonKey2 || !mod)
    return;
  const g = globalThis;
  if (!g.__WAP_ADDON_MODULES__)
    g.__WAP_ADDON_MODULES__ = {};
  g.__WAP_ADDON_MODULES__[addonKey2] = mod;
}
const addonKey = "tk_business";
const sharedVersion = "wap-core-1.0.0";
const pages = {};
const diyComponents = {};
const langs = {};
registerAddonModule(addonKey, { pages, diyComponents, langs });
export {
  addonKey,
  diyComponents,
  langs,
  pages,
  sharedVersion
};
