import { P as request, u as useSystemStore, a5 as isWeixinBrowser, a6 as currRoute, n as img, a9 as currShareRoute, a as getStorageSync } from "./system.b0f38746.js";
import "/wap/assets/shared/vue.js";
import { w as wechat } from "./wechat.a6e641c4.js";
function getDiyInfo(params) {
  return request.get("diy/diy", params);
}
function getShareInfo(params) {
  return request.get("diy/share", params);
}
const useShare = () => {
  let wechatOptions = {};
  let weappOptions = {};
  useSystemStore();
  const wechatInit = () => {
    if (!isWeixinBrowser())
      return;
    wechat.init();
  };
  const wechatShare = () => {
    if (!isWeixinBrowser())
      return;
    wechat.share(wechatOptions);
  };
  const getQuery = () => {
    let query = currShareRoute().params;
    let wap_member_id = getStorageSync("wap_member_id");
    if (wap_member_id) {
      query.mid = wap_member_id;
    }
    let queryStr = [];
    for (let key in query) {
      queryStr.push(key + "=" + query[key]);
    }
    return queryStr;
  };
  const setShare = (options = {}) => {
    if (currRoute() == "" || currRoute().indexOf("app/pages/index/close") != -1 || currRoute().indexOf("app/pages/index/nosite") != -1)
      return;
    let queryStr = getQuery();
    let h5Link = "";
    h5Link = location.origin + location.pathname + (queryStr.length > 0 ? "?" + queryStr.join("&") : "");
    wechatOptions = {
      link: h5Link
    };
    weappOptions = {
      path: "/" + currRoute() + (queryStr.length > 0 ? "?" + queryStr.join("&") : ""),
      query: queryStr.join("&")
    };
    if (options && Object.keys(options).length) {
      if (options.wechat) {
        wechatOptions.title = options.wechat.title || "";
        wechatOptions.link = options.wechat.link || h5Link;
        wechatOptions.desc = options.wechat.desc || "";
        wechatOptions.imgUrl = options.wechat.url ? img(options.wechat.url) : "";
        wechatShare();
      }
      if (options.weapp) {
        weappOptions.title = options.weapp.title || "";
        if (options.weapp.path)
          weappOptions.path = options.weapp.path;
        weappOptions.imageUrl = options.weapp.url ? img(options.weapp.url) : "";
        useSystemStore().shareCallback = options.weapp.callback || null;
      }
      if (options.hasOwnProperty("isStop") && options.isStop) {
        useSystemStore().$patch((state) => {
          state.shareOptions = {
            wechatOptions,
            weappOptions
          };
        });
        return;
      }
    }
    getShareInfo({
      route: "/" + currRoute(),
      params: JSON.stringify(currShareRoute().params)
    }).then((res) => {
      var _a, _b;
      let data = res.data;
      let wechat2 = data.wechat;
      if (wechat2) {
        wechatOptions.title = wechat2.title ? wechat2.title : (_a = options.wechat) == null ? void 0 : _a.title;
        wechatOptions.desc = wechat2.desc ? wechat2.desc : (_b = options.wechat) == null ? void 0 : _b.desc;
        wechatOptions.imgUrl = wechat2.url ? img(wechat2.url) : "";
      } else {
        wechatOptions.title = document ? document.title : "";
        wechatOptions.desc = "";
      }
      wechatShare();
      let weapp = data.weapp;
      if (weapp) {
        weappOptions.title = weapp.title;
        weappOptions.imageUrl = weapp.url ? img(weapp.url) : "";
      }
      useSystemStore().$patch((state) => {
        state.shareOptions = {
          wechatOptions,
          weappOptions
        };
      });
    });
    useSystemStore().$patch((state) => {
      state.shareOptions = {
        wechatOptions,
        weappOptions
      };
    });
  };
  const shareApp = (options = {}) => {
  };
  const shareTime = (options = {}) => {
  };
  const disableShare = () => {
    if (isWeixinBrowser()) {
      wechat.init(() => {
        wechat.disableShare();
      });
    }
  };
  return {
    wechatInit,
    setShare,
    onShareAppMessage: shareApp,
    onShareTimeline: shareTime,
    disableShare
  };
};
export {
  getDiyInfo as g,
  useShare as u
};
