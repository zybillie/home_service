import { checkOrder, cancelOrder, deleteOrder } from '@/addon/home_service/user/api/order'
import { cancelIntent} from '@/addon/home_service/user/api/intent'
import useSystemStore from '@/stores/system';
import { uploadImage } from '@/app/api/system'
import useConfigStore from "@/stores/config";
import { redirect } from '@/utils/common'
import { useSubscribeMessage } from '@/hooks/useSubscribeMessage'
const systemStore = useSystemStore()

class OrderMethods {
	/**
	 * 处理订单操作
	 */
	static orderClickFunction(data : any, key : string, callback ?: () => void) : void {
		/**
		 * 验收操作
		 */
		if (key === 'again_check') {
			const params = {
				order_id: data.order_id
			};

			checkOrder(params).then((res) => {
				uni.showToast({ title: res.msg, icon: 'none' });
				if (callback && typeof callback === 'function') {
					callback();
				}
			}).catch((err) => {
				callback();
			});
		}
		/**
		 * 取消订单
		 */
		if (key === 'action_cancel') {
			uni.showModal({
				title: '提示',
				content: '您确定要取消该订单吗？',
				confirmColor: useConfigStore().themeColor['--primary-color'],
				success: res => {
					if (res.confirm) {
						cancelOrder(data.order_id).then((res) => {
							callback();
						}).catch(() => {
							callback();
						})
					}
				}
			})
		}
		/**
		 * 删除订单
		 */
		if (key === 'action_delete') {
			uni.showModal({
				title: '提示',
				content: '您确定要删除该订单吗？',
				confirmColor: useConfigStore().themeColor['--primary-color'],
				success: res => {
					if (res.confirm) {
						deleteOrder(data.order_id).then((res) => {
							callback();
						}).catch(() => {
							callback();
						})
					}
				}
			})
		}
		
		/**
		 * 评价订单
		 */
		if (key === 'action_order_review_share') {
			redirect({url:'/addon/home_service/user/pages/order/evaluate/evaluate',param:{order_id:data.order_id}})
		}
		
		/**
		 * 售后订单
		 */
		if (key === 'action_refund') {
			redirect({url:'/addon/home_service/user/pages/order/refund/apply',param:{order_id:data.order_id}})
			useSubscribeMessage().request('home_service_refund')
		}
		
		/**
		 * 联系技师
		 */
		if (key === 'action_contact_technician') {
			uni.makePhoneCall({
				phoneNumber: data.technician?.mobile,
			});
		}
		
		/**
		 * 再来一单
		 */
		if (key === 'action_order_again') {
			
			const datas = {
			    sku_id: data.item[0].item_id,
			    num: 1
			};
			
			uni.setStorage({
				key: 'o2oCreateData',
				data: {
					sku: datas
				},
				success: () => {
					redirect({ url: '/addon/home_service/user/pages/order/payment', param: { id: data.item[0].goods_id } })
				}
			});
		}
		
		/**
		 * 查看报价
		 */
		if (key === 'view_quotation') {
			redirect({url:'/addon/home_service/user/pages/order/intent_order/detail',param:{order_id:data.id}})
		}
		
		/**
		 * 取消需求
		 */
		if (key === 'cancel_demand') {
			let params = {
				id:data.id
			}
			uni.showModal({
				title: '提示',
				content: '您确定要取消该订单吗？',
				confirmColor: useConfigStore().themeColor['--primary-color'],
				success: res => {
					if (res.confirm) {
						cancelIntent(params).then((res) => {
							callback();
						}).catch(() => {
							callback();
						})
					}
				}
			})
		}
		
		/**
		 * 修改需求
		 */
		if (key === 'modify_demand') {
			redirect({url:'/addon/home_service/user/pages/order/intent_order/payment',param:{id:data.id}})
		}
		
		
		/**
		 * 查看主订单
		 */
		if (key === 'view_main_order') {
			console.log(data)
			redirect({url:'/addon/home_service/user/pages/order/detail',param:{order_id:data.order_id}})
		}
		console.log(key)
	}
}

export default OrderMethods;