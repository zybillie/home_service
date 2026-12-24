import { u as useSystemStore, an as getWechatSdkConfig, c as getStorageSync, i as isWeixinBrowser } from "./auth.fe3b77d8.js";
import { w as weixinJsSdkExports } from "./index.ccc5bdb6.js";
class Wechat {
  constructor() {
  }
  init(callback = null) {
    const systemStore = useSystemStore();
    getWechatSdkConfig({
      url: systemStore.systemInfo.platform == "ios" ? getStorageSync("initUrl") : location.href
    }).then((res) => {
      const { data } = res;
      weixinJsSdkExports.config({
        debug: false,
        // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
        appId: data.appId,
        // 必填，公众号的唯一标识
        timestamp: data.timestamp,
        // 必填，生成签名的时间戳
        nonceStr: data.nonceStr,
        // 必填，生成签名的随机串
        signature: data.signature,
        // 必填，签名
        jsApiList: ["chooseWXPay", "updateAppMessageShareData", "updateTimelineShareData", "scanQRCode", "getLocation", "openLocation", "hideMenuItems"]
        // 必填，需要使用的JS接口列表
      });
      if (callback)
        callback();
    });
  }
  /**
   * 发起支付
   */
  pay(options) {
    weixinJsSdkExports.ready(() => {
      weixinJsSdkExports.chooseWXPay(options);
    });
  }
  /**
   * 分享设置
   */
  share(options) {
    weixinJsSdkExports.ready(() => {
      weixinJsSdkExports.updateAppMessageShareData(options);
      weixinJsSdkExports.updateTimelineShareData(options);
    });
  }
  /**
   * 扫一扫
   * @param {Object} callback
   */
  scanQRCode(callback) {
    weixinJsSdkExports.ready(() => {
      weixinJsSdkExports.scanQRCode({
        needResult: 1,
        scanType: ["qrCode"],
        success: function(res) {
          typeof callback == "function" && callback(res);
        }
      });
    });
  }
  /**
   * 获取地理位置接口
   * @param {Object} callback
   */
  getLocation(callback) {
    weixinJsSdkExports.ready(function() {
      weixinJsSdkExports.getLocation({
        type: "gcj02",
        success: function(res) {
          typeof callback == "function" && callback(res);
        }
      });
    });
  }
  /**
  * 导航
  * @param {Object} callback
  */
  openLocation(data, callback = null) {
    weixinJsSdkExports.ready(function() {
      weixinJsSdkExports.openLocation({
        latitude: data.latitude,
        // 纬度，浮点数，范围为90 ~ -90
        longitude: data.longitude,
        // 经度，浮点数，范围为180 ~ -180
        name: data.name,
        // 位置名
        address: data.address,
        // 地址详情说明
        scale: data.scale || 28,
        // 地图缩放级别,整形值,范围从1~28。默认为最大
        success: function(res) {
          typeof callback == "function" && callback(res);
        },
        fail: function(res) {
          typeof callback == "function" && callback(res);
        }
      });
    });
  }
  /**
   * 商家转账接口
   * @param {Object} options 转账参数
   * @param callback
   */
  transfer(options, callback) {
    weixinJsSdkExports.ready(() => {
      weixinJsSdkExports.checkJsApi({
        jsApiList: ["requestMerchantTransfer"],
        success: function(res) {
          if (res.checkResult["requestMerchantTransfer"]) {
            WeixinJSBridge.invoke(
              "requestMerchantTransfer",
              options,
              (res2) => {
                typeof callback == "function" && callback(res2);
              }
            );
          } else {
            alert("你的微信版本过低，请更新至最新版本。");
          }
        },
        fail: function(err) {
          typeof callback == "function" && callback(err);
        },
        cancel: function(err) {
          typeof callback == "function" && callback(err);
        }
      });
    });
  }
  /**
   * 禁用分享（小程序和公众号）
   */
  disableShare() {
    if (isWeixinBrowser()) {
      weixinJsSdkExports.ready(() => {
        weixinJsSdkExports.checkJsApi({
          jsApiList: ["hideMenuItems"],
          success: (res) => {
            if (res.checkResult.hideMenuItems) {
              weixinJsSdkExports.hideMenuItems({
                menuList: [
                  "menuItem:share:appMessage",
                  "menuItem:share:timeline",
                  "menuItem:share:qq",
                  "menuItem:share:QZone",
                  "menuItem:share:weiboApp",
                  "menuItem:favorite"
                ],
                success: () => console.log("公众号分享已禁用"),
                fail: (err) => console.error("隐藏菜单失败：", err)
              });
            } else {
              console.warn("无hideMenuItems权限，无法禁用分享");
            }
          },
          fail: (err) => console.error("检查权限失败：", err)
        });
      });
    }
  }
}
const wechat = new Wechat();
export {
  wechat as w
};
