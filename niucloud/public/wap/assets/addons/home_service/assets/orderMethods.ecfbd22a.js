import { u as useSystemStore, s as showToast, ae as navigateTo, w as showModal } from "./auth.fe3b77d8.js";
import "./modal.8c1bc6e1.js";
import { s as startService, i as cancelIntent, j as departOrder, p as photoTaken, k as saveCheck, l as editServiceTime } from "./order.38425f35.js";
import { reactive } from "/wap/assets/shared/vue.js";
const popupState = reactive({
  visible: false,
  order: null,
  actionKey: ""
});
function setPopupState(params) {
  popupState.visible = params.visible ?? true;
  popupState.order = params.order ?? null;
  popupState.actionKey = params.actionKey ?? "";
  popupState.onConfirm = params.onConfirm;
  popupState.onClose = params.onClose;
}
function openPopup(params) {
  setPopupState({ ...params, visible: true });
}
function closePopup() {
  popupState.visible = false;
  popupState.order = null;
  popupState.actionKey = "";
  popupState.onConfirm = void 0;
  popupState.onClose = void 0;
}
function confirmPopup(payload) {
  try {
    if (typeof popupState.onConfirm === "function") {
      popupState.onConfirm(payload);
    }
  } finally {
    closePopup();
  }
}
const systemStore = useSystemStore();
class OrderMethods {
  /**
   * 处理订单操作
   */
  static orderClickFunction(data, key, callback) {
    var _a;
    if (key === "action_depart") {
      openPopup({
        visible: true,
        order: data,
        actionKey: key,
        onConfirm: async () => {
          var _a2, _b;
          try {
            const params = {
              order_id: data.order_id,
              depart_lat_lng: ((_a2 = systemStore.diyAddressInfo) == null ? void 0 : _a2.latitude) + "," + ((_b = systemStore.diyAddressInfo) == null ? void 0 : _b.longitude)
            };
            const res = await departOrder(params);
            showToast({ title: res.msg, icon: "none" });
            if (callback && typeof callback === "function") {
              callback();
            }
          } catch (err) {
            showToast({ title: err.msg || "操作失败", icon: "none" });
          } finally {
            closePopup();
          }
        }
      });
    }
    if (key === "action_photo_taken") {
      openPopup({
        visible: true,
        order: data,
        actionKey: key,
        onConfirm: async (popupData) => {
          var _a2, _b, _c;
          try {
            if (data.item[0].is_force_clock_in) {
              if (!popupData || !popupData.imgList || popupData.imgList.length === 0) {
                showToast({ title: "请至少上传一张照片", icon: "none" });
                return;
              }
            }
            const params = {
              order_id: data.order_id,
              take_photos: popupData.imgList.toString(),
              take_address: {
                latng: ((_a2 = systemStore.diyAddressInfo) == null ? void 0 : _a2.latitude) + "," + ((_b = systemStore.diyAddressInfo) == null ? void 0 : _b.longitude),
                take_address: (_c = systemStore.diyAddressInfo) == null ? void 0 : _c.full_address
              }
            };
            const res = await photoTaken(params);
            showToast({ title: res.msg, icon: "none" });
            if (callback && typeof callback === "function") {
              callback();
            }
          } catch (err) {
            showToast({ title: err.msg || "操作失败", icon: "none" });
          } finally {
            closePopup();
          }
        }
      });
    }
    if (key === "action_action_start") {
      const params = {
        order_id: data.order_id
      };
      startService(params).then((res) => {
        showToast({ title: res.msg, icon: "none" });
        if (callback && typeof callback === "function") {
          callback();
        }
      }).catch((err) => {
        showToast({ title: err.msg || "操作失败", icon: "none" });
      });
    }
    if (key === "action_save_check") {
      openPopup({
        visible: true,
        order: data,
        actionKey: key,
        onConfirm: async (popupData) => {
          try {
            if (data.item[0].is_finish_photograph) {
              if (!popupData || !popupData.imgList || popupData.imgList.length === 0) {
                showToast({ title: "请至少上传一张照片", icon: "none" });
                return;
              }
            }
            const params = {
              order_id: data.order_id,
              check_photos: popupData.imgList.toString()
            };
            const res = await saveCheck(params);
            showToast({ title: res.msg, icon: "none" });
            if (callback && typeof callback === "function") {
              callback();
            }
          } catch (err) {
            showToast({ title: err.msg || "操作失败", icon: "none" });
          } finally {
            closePopup();
          }
        }
      });
    }
    if (key == "action_order_item") {
      navigateTo({
        url: "/addon/home_service/technician/pages/order/additional?order_id=" + data.order_id
      });
    }
    if (key === "edit_reserve_service_time") {
      openPopup({
        visible: true,
        order: data,
        actionKey: key,
        onConfirm: async (popupData) => {
          console.log(popupData.reserve_service_time);
          if (!popupData || !popupData.reserve_service_time) {
            showToast({ title: "请选择服务时间", icon: "none" });
            return;
          }
          const date = new Date(popupData.reserve_service_time);
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, "0");
          const day = String(date.getDate()).padStart(2, "0");
          const hours = String(date.getHours()).padStart(2, "0");
          const minutes = String(date.getMinutes()).padStart(2, "0");
          const seconds = String(date.getSeconds()).padStart(2, "0");
          const params = {
            order_id: data.order_id,
            reserve_service_time: `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
          };
          const res = await editServiceTime(params);
          showToast({ title: res.msg, icon: "none" });
          if (callback && typeof callback === "function") {
            callback();
          }
          console.log(3);
          closePopup();
        }
      });
    }
    if (key === "submit_quote") {
      navigateTo({
        url: "/addon/home_service/technician/pages/order/indent_order?order_id=" + data.id
      });
    }
    if (key === "grab_order") {
      navigateTo({
        url: "/addon/home_service/technician/pages/order/indent_order?order_id=" + data.id
      });
    }
    if (key === "modify_quotation") {
      navigateTo({
        url: "/addon/home_service/technician/pages/order/indent_order?order_id=" + data.item_id + "&is_edit=1"
      });
    }
    if (key === "cancel_quotation") {
      showModal({
        title: "提示",
        content: "您确定要取消该报价吗？取消后将不能再次竞价",
        success: (res) => {
          if (res.confirm) {
            cancelIntent({ item_id: data.item_id }).then((res2) => {
              if (callback && typeof callback === "function") {
                callback();
              }
            }).catch(() => {
              if (callback && typeof callback === "function") {
                callback();
              }
            });
          }
        }
      });
    }
    if (key === "view_main_order") {
      navigateTo({
        url: "/addon/home_service/technician/pages/order/detail?order_id=" + (data.order_id || ((_a = data.intent) == null ? void 0 : _a.order_id))
      });
    }
  }
}
export {
  OrderMethods as O,
  confirmPopup as a,
  closePopup as c,
  popupState as p
};
