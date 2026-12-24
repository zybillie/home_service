import { u as useSystemStore, s as showToast, w as showModal, b as useConfigStore, r as redirect, F as makePhoneCall, a9 as setStorage } from "./auth.fe3b77d8.js";
import "./modal.8c1bc6e1.js";
import { c as checkOrder, b as cancelOrder, d as deleteOrder } from "./order.0996b313.js";
import { c as cancelIntent } from "./intent.2383d6e4.js";
useSystemStore();
class OrderMethods {
  /**
   * 处理订单操作
   */
  static orderClickFunction(data, key, callback) {
    var _a;
    if (key === "again_check") {
      const params = {
        order_id: data.order_id
      };
      checkOrder(params).then((res) => {
        showToast({ title: res.msg, icon: "none" });
        if (callback && typeof callback === "function") {
          callback();
        }
      }).catch((err) => {
        callback();
      });
    }
    if (key === "action_cancel") {
      showModal({
        title: "提示",
        content: "您确定要取消该订单吗？",
        confirmColor: useConfigStore().themeColor["--primary-color"],
        success: (res) => {
          if (res.confirm) {
            cancelOrder(data.order_id).then((res2) => {
              callback();
            }).catch(() => {
              callback();
            });
          }
        }
      });
    }
    if (key === "action_delete") {
      showModal({
        title: "提示",
        content: "您确定要删除该订单吗？",
        confirmColor: useConfigStore().themeColor["--primary-color"],
        success: (res) => {
          if (res.confirm) {
            deleteOrder(data.order_id).then((res2) => {
              callback();
            }).catch(() => {
              callback();
            });
          }
        }
      });
    }
    if (key === "action_order_review_share") {
      redirect({ url: "/addon/home_service/user/pages/order/evaluate/evaluate", param: { order_id: data.order_id } });
    }
    if (key === "action_refund") {
      redirect({ url: "/addon/home_service/user/pages/order/refund/apply", param: { order_id: data.order_id } });
    }
    if (key === "action_contact_technician") {
      makePhoneCall({
        phoneNumber: (_a = data.technician) == null ? void 0 : _a.mobile
      });
    }
    if (key === "action_order_again") {
      const datas = {
        sku_id: data.item[0].item_id,
        num: 1
      };
      setStorage({
        key: "o2oCreateData",
        data: {
          sku: datas
        },
        success: () => {
          redirect({ url: "/addon/home_service/user/pages/order/payment", param: { id: data.item[0].goods_id } });
        }
      });
    }
    if (key === "view_quotation") {
      redirect({ url: "/addon/home_service/user/pages/order/intent_order/detail", param: { order_id: data.id } });
    }
    if (key === "cancel_demand") {
      let params = {
        id: data.id
      };
      showModal({
        title: "提示",
        content: "您确定要取消该订单吗？",
        confirmColor: useConfigStore().themeColor["--primary-color"],
        success: (res) => {
          if (res.confirm) {
            cancelIntent(params).then((res2) => {
              callback();
            }).catch(() => {
              callback();
            });
          }
        }
      });
    }
    if (key === "modify_demand") {
      redirect({ url: "/addon/home_service/user/pages/order/intent_order/payment", param: { id: data.id } });
    }
    if (key === "view_main_order") {
      console.log(data);
      redirect({ url: "/addon/home_service/user/pages/order/detail", param: { order_id: data.order_id } });
    }
    console.log(key);
  }
}
export {
  OrderMethods as O
};
