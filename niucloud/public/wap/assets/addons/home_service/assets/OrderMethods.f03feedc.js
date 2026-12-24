import { r as redirect, s as showToast, w as showModal } from "./auth.fe3b77d8.js";
import "./modal.8c1bc6e1.js";
import { e as getGrapOrderDetail, i as dispatchOrder, t as transferOrder, r as reminderOrder } from "./order.15b871e5.js";
import { d as cancelIntent } from "./intent.744ee284.js";
class OrderMethods {
  /**
   * 处理订单操作
   */
  static orderClickFunction(data, key, callback) {
    var _a;
    console.log(key);
    if (key === "action_dispatch" || key === "action_transfer") {
      getGrapOrderDetail(data.order_id).then((res) => {
        redirect({ url: "/addon/home_service/store/pages/order/dispatchTechnician", param: { order_id: data.order_id, key, category_id: res.data.category_id, reserve_service_time_stamp: res.data.reserve_service_time_stamp } });
      });
    }
    if (key === "dispatch") {
      let params = {
        technician_id: data.id,
        order_id: data.order_id
      };
      dispatchOrder(params).then((res) => {
        showToast({ title: res.msg, icon: "none" });
        if (callback && typeof callback === "function") {
          callback();
        }
      }).catch((err) => {
        showToast({ title: err.msg || "操作失败", icon: "none" });
      });
    }
    if (key == "transfer") {
      let params = {
        technician_id: data.id,
        order_id: data.order_id
      };
      transferOrder(params).then((res) => {
        showToast({ title: res.msg, icon: "none" });
        if (callback && typeof callback === "function") {
          callback();
        }
      }).catch((err) => {
        showToast({ title: err.msg || "操作失败", icon: "none" });
      });
    }
    if (key === "action_reminder") {
      let params = {
        order_id: data.order_id
      };
      reminderOrder(params).then((res) => {
        showToast({ title: res.msg, icon: "none" });
        if (callback && typeof callback === "function") {
          callback();
        }
      }).catch((err) => {
      });
    }
    if (key === "submit_quote") {
      redirect({ url: "/addon/home_service/store/pages/order/indent_order", param: { order_id: data.id } });
    }
    if (key === "grab_order") {
      redirect({ url: "/addon/home_service/store/pages/order/indent_order", param: { order_id: data.id } });
    }
    if (key === "modify_quotation") {
      redirect({ url: "/addon/home_service/store/pages/order/indent_order", param: { order_id: data.item_id, is_edit: 1 } });
    }
    if (key === "cancel_quotation") {
      showModal({
        title: "提示",
        content: "您确定要取消该报价吗？取消后将不能再次竞价",
        success: (res) => {
          if (res.confirm) {
            cancelIntent({ item_id: data.item_id }).then((res2) => {
              callback();
            }).catch(() => {
              callback();
            });
          }
        }
      });
    }
    if (key === "view_main_order") {
      console.log(data);
      redirect({ url: "/addon/home_service/store/pages/order/detail", param: { order_id: data.order_id || ((_a = data.intent) == null ? void 0 : _a.order_id) } });
    }
  }
}
export {
  OrderMethods as O
};
