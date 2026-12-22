import { dispatchOrder,reminderOrder,transferOrder,getGrapOrderDetail} from '@/addon/home_service/store/api/order'
import { cancelIntent} from '@/addon/home_service/store/api/intent'

import { uploadImage } from '@/app/api/system'
import {  redirect } from '@/utils/common'


class OrderMethods {
	/**
	 * 处理订单操作
	 */
	static orderClickFunction(data : any, key : string, callback ?: () => void) : void {
		console.log(key)
		/**
		 * 去派单
		 */
		if (key === 'action_dispatch' || key ==='action_transfer') {
			getGrapOrderDetail(data.order_id).then((res)=>{
				redirect({url:'/addon/home_service/store/pages/order/dispatchTechnician',param:{order_id:data.order_id,key:key,category_id:res.data.category_id,reserve_service_time_stamp:res.data.reserve_service_time_stamp}})
			})
			// 显示确认出发弹窗
		}
		/**
		 * 派单
		 */
		
		if(key === 'dispatch'){
			let params = {
				technician_id:data.id,
				order_id:data.order_id
			}
			dispatchOrder(params).then((res) => {
				uni.showToast({ title: res.msg, icon: 'none' });
				if (callback && typeof callback === 'function') {
					callback();
				}
			}).catch((err) => {
				uni.showToast({ title: err.msg || '操作失败', icon: 'none' });
			});
		}
		if(key == 'transfer'){
			let params = {
				technician_id:data.id,
				order_id:data.order_id
			}
			transferOrder(params).then((res) => {
				uni.showToast({ title: res.msg, icon: 'none' });
				if (callback && typeof callback === 'function') {
					callback();
				}
			}).catch((err) => {
				uni.showToast({ title: err.msg || '操作失败', icon: 'none' });
			});
		}
		/**
		 * 派单
		 */
		if(key === 'action_reminder'){
			let params = {
				order_id:data.order_id
			}
			reminderOrder(params).then((res) => {
				uni.showToast({ title: res.msg, icon: 'none' });
				if (callback && typeof callback === 'function') {
					callback();
				}
			}).catch((err) => {
			});
		}
		
		/**
		 * 报价
		 */
		if(key === 'submit_quote'){
			redirect({url:'/addon/home_service/store/pages/order/indent_order',param:{order_id:data.id}})
		}
		
		/**
		 * 抢单
		 */
		if(key === 'grab_order'){
			redirect({url:'/addon/home_service/store/pages/order/indent_order',param:{order_id:data.id}})
		}
		
		/**
		 * 修改报价
		 */
		if (key === 'modify_quotation') {
			redirect({ url: '/addon/home_service/store/pages/order/indent_order', param: { order_id: data.item_id,is_edit:1 } })
		}
		
		/**
		 * 取消报价
		 */
		if (key === 'cancel_quotation') {
			uni.showModal({
				title: '提示',
				content: '您确定要取消该报价吗？取消后将不能再次竞价',
				success: res => {
					if (res.confirm) {
						cancelIntent({item_id:data.item_id}).then((res) => {
							callback();
						}).catch(() => {
							callback();
						})
					}
				}
			})
		}
		
		
		/**
		 * 查看主订单
		 */
		if (key === 'view_main_order') {
			console.log(data)
			redirect({ url: '/addon/home_service/store/pages/order/detail', param: { order_id: data.order_id || data.intent?.order_id } })
		}
	}
}

export default OrderMethods;