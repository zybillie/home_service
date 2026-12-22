import { u as useSystemStore, W as removeStorageSync, c as getStorageSync, i as isWeixinBrowser, X as getAddressByLatlng, Y as setStorageSync, Z as openMapSelector } from "./auth.11c2529f.js";
import { o as onLoad } from "./uni-app.es.725ef33e.js";
import { w as wechat } from "./wechat.9c6c2050.js";
function useLocation(isOpenLocation) {
  const systemStore = useSystemStore();
  let isOpen = isOpenLocation;
  if (systemStore.mapConfig.is_open != 1) {
    isOpen = false;
  }
  const onLoadLifeCycle = (callback = "") => {
    onLoad((option) => {
      if (option && option.latng) {
        getAddressByLatlngFn(option.latng);
      }
      removeStorageSync("manually_select_location_from_map");
      typeof callback == "function" && callback(option);
    });
  };
  const init = () => {
    if (!isOpen)
      return false;
    if (!getStorageSync("manually_select_location_from_map")) {
      if (isWeixinBrowser() && systemStore.mapConfig.is_open && !getStorageSync("location_address")) {
        wechat.init(() => {
          wechat.getLocation((res) => {
            let latlng = res.latitude + "," + res.longitude;
            getAddressByLatlngFn(latlng);
          });
        });
      }
    }
  };
  const refreshLocation = () => {
    if (!isOpen)
      return false;
    if (!getStorageSync("manually_select_location_from_map") && getStorageSync("location_address")) {
      if (locationStorage() && !locationStorage().is_expired) {
        systemStore.setAddressInfo(getStorageSync("location_address"));
      } else {
        removeStorageSync("location_address");
      }
    }
    if (!getStorageSync("manually_select_location_from_map") && locationStorage() && locationStorage().is_expired) {
      init();
    }
  };
  const getAddressByLatlngFn = (latlng = "") => {
    if (!isOpen)
      return false;
    let data = { latlng: "" };
    if (latlng) {
      data.latlng = latlng;
    } else {
      data.latlng = systemStore.diyAddressInfo.latitude + "," + systemStore.diyAddressInfo.longitude;
    }
    getAddressByLatlng(data).then((res) => {
      if (res.data && Object.keys(res.data).length) {
        let obj = {};
        let latlngArr = data.latlng.split(",");
        obj.latitude = latlngArr[0];
        obj.longitude = latlngArr[1];
        obj.full_address = res.data.province != void 0 ? res.data.province : "";
        obj.full_address += res.data.city != void 0 ? res.data.city : "";
        obj.full_address += res.data.district != void 0 ? res.data.district : "";
        obj.full_address += res.data.community != void 0 ? res.data.community : "";
        obj.province_id = res.data.province_id;
        obj.province = res.data.province;
        obj.city_id = res.data.city_id;
        obj.city = res.data.city;
        obj.district_id = res.data.district_id;
        obj.district = res.data.district;
        obj.community = res.data.community;
        obj.formatted_addresses = res.data.formatted_addresses;
        systemStore.setAddressInfo(obj);
      } else {
        systemStore.setAddressInfo();
      }
      setTimeout(() => {
        removeStorageSync("manually_select_location_from_map");
      }, 500);
    });
  };
  const reposition = () => {
    if (!isOpen)
      return false;
    let latitude = systemStore.diyAddressInfo ? systemStore.diyAddressInfo.latitude : "";
    let longitude = systemStore.diyAddressInfo ? systemStore.diyAddressInfo.longitude : "";
    setStorageSync("manually_select_location_from_map", true);
    let backurl = location.origin + location.pathname;
    let params = "";
    if (latitude && longitude) {
      params = `latng=${latitude},${longitude}`;
    }
    openMapSelector(backurl, params);
  };
  const locationStorage = () => {
    let data = getStorageSync("location_address");
    if (data) {
      const date = new Date();
      if (systemStore.mapConfig.valid_time > 0) {
        data.is_expired = date.getTime() / 1e3 > data.valid_time;
      } else {
        data.is_expired = false;
      }
    } else {
      data = {
        is_expired: false
      };
    }
    return data;
  };
  return {
    init,
    onLoad: onLoadLifeCycle,
    refresh: refreshLocation,
    reposition
  };
}
export {
  useLocation as u
};
