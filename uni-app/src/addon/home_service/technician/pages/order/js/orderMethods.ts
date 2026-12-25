import { departOrder, photoTaken, startService, saveCheck, editServiceTime,cancelIntent } from '@/addon/home_service/technician/api/order'
import useSystemStore from '@/stores/system';
import { uploadImage } from '@/app/api/system'
import { img, redirect, copy, timeStampTurnTime } from '@/utils/common'
import { openPopup, closePopup } from './popupStatus'

const systemStore = useSystemStore()

/**
 * 后端拦截「增项未支付」：错误码 HOME_SERVICE_ORDER_ITEM_NOT_PAY，文案「当前订单有项目未支付，请先支付」
 */
const isUnpaidItemError = (err : any) : boolean => {
	const msg = String(err?.msg || err?.message || err?.data?.msg || '')
	const code = String(err?.code ?? err?.data?.code ?? '')
	return code === 'HOME_SERVICE_ORDER_ITEM_NOT_PAY' || msg.indexOf('HOME_SERVICE_ORDER_ITEM_NOT_PAY') >= 0
		|| (msg.indexOf('未支付') >= 0 && (msg.indexOf('项目') >= 0 || msg.indexOf('增项') >= 0 || msg.indexOf('附加') >= 0))
}

const showUnpaidItemGuide = (data : any) : void => {
	uni.showModal({
		title: '有增项服务未支付',
		content: '当前订单存在客户尚未支付的增项服务，暂时无法提交服务完成。可前往增项页查看，或提醒客户尽快完成支付。',
		confirmText: '查看增项',
		cancelText: '提醒客户付款',
		success: (res) => {
			if (res.confirm) {
				uni.navigateTo({
					url: '/addon/home_service/technician/pages/order/additional?order_id=' + data.order_id
				})
			} else if (res.cancel) {
				const mobile = data?.taker_mobile || data?.member?.mobile
				if (mobile) {
					uni.makePhoneCall({ phoneNumber: String(mobile), fail: () => {} })
				} else {
					uni.showToast({ title: '请提醒客户在订单中支付增项服务', icon: 'none' })
				}
			}
		}
	})
}

class OrderMethods {
	/**
	 * 处理订单操作
	 */
	static orderClickFunction(data : any, key : string, callback ?: () => void) : void {
		/**
		 * 开始出发
		 */
		if (key === 'action_depart') {
			// 显示确认出发弹窗
			openPopup({
				visible: true,
				order: data,
				actionKey: key,
				onConfirm: async () => {
					try {
						const params = {
							order_id: data.order_id,
							depart_lat_lng: systemStore.diyAddressInfo?.latitude + ',' + systemStore.diyAddressInfo?.longitude
						};

						const res = await departOrder(params);
						uni.showToast({ title: res.msg, icon: 'none' });
						if (callback && typeof callback === 'function') {
							callback(); // 触发刷新
						}
					} catch (err : any) {
						uni.showToast({ title: err.msg || '操作失败', icon: 'none' });
					} finally {
						closePopup();
					}
				}
			});
		}

		/**
		 * 拍照操作
		 */
		if (key === 'action_photo_taken') {
			// 存储图片列表的临时变量
			const imgList : string[] = [];
			// 显示拍照弹窗
			openPopup({
				visible: true,
				order: data,
				actionKey: key,
				onConfirm: async (popupData : any) => {
					try {
						if (data.item[0].is_force_clock_in) {
							if (!popupData || !popupData.imgList || popupData.imgList.length === 0) {
								uni.showToast({ title: '请至少上传一张照片', icon: 'none' });
								return;
							}
						}

						const params = {
							order_id: data.order_id,
							take_photos: popupData.imgList.toString(),
							take_address: {
								latng: systemStore.diyAddressInfo?.latitude + ',' + systemStore.diyAddressInfo?.longitude,
								take_address: systemStore.diyAddressInfo?.full_address
							}
						};

						const res = await photoTaken(params);
						uni.showToast({ title: res.msg, icon: 'none' });
						if (callback && typeof callback === 'function') {
							callback(); // 触发刷新
						}
					} catch (err : any) {
						uni.showToast({ title: err.msg || '操作失败', icon: 'none' });
					} finally {
						closePopup();
					}
				}
			});
		}

		/**
		 * 开始服务
		 */
		if (key === 'action_action_start') {
			const params = {
				order_id: data.order_id
			};
			const serviceName = data?.item?.[0]?.item_name || data?.item_name || '当前服务项目'

			// 二次确认防误触：确认已到场后再开始服务
			uni.showModal({
				title: '确认开始服务',
				content: `服务项目：${serviceName}\n请确认您已到达服务现场，现在开始施工？`,
				confirmText: '开始服务',
				cancelText: '取消',
				success: (modalRes) => {
					if (!modalRes.confirm) return
					startService(params).then((res) => {
						uni.showToast({ title: res.msg, icon: 'none' });
						if (callback && typeof callback === 'function') {
							callback();
						}
					}).catch((err) => {
						uni.showToast({ title: err.msg || '操作失败', icon: 'none' });
					});
				}
			})
		}

		/**
		 * 服务完成
		 */
		if (key === 'action_save_check') {
			// 存储图片列表的临时变量
			const imgList : string[] = [];
			// 显示拍照弹窗
			openPopup({
				visible: true,
				order: data,
				actionKey: key,
				onConfirm: async (popupData : any) => {
					try {
						if (data.item[0].is_finish_photograph) {
							if (!popupData || !popupData.imgList || popupData.imgList.length === 0) {
								uni.showToast({ title: '请至少上传一张照片', icon: 'none' });
								return;
							}
						}

						const params = {
							order_id: data.order_id,
							check_photos: (popupData?.imgList || []).toString(),
							check_remark: String(popupData?.check_remark || '').trim()
						};
						const res = await saveCheck(params);
						uni.showToast({ title: res.msg, icon: 'none' });
						if (callback && typeof callback === 'function') {
							callback(); // 触发刷新
						}
					} catch (err : any) {
						if (isUnpaidItemError(err)) {
							showUnpaidItemGuide(data)
						} else {
							uni.showToast({ title: err?.msg || '操作失败', icon: 'none' });
						}
					} finally {
						closePopup();
					}
				}
			});
		}

		/**
		 * 增值服务
		 */
		if (key == 'action_order_item') {
			uni.navigateTo({
				url: '/addon/home_service/technician/pages/order/additional?order_id=' + data.order_id
			})
		}
		/**
		 * 修改服务时间
		 */
		if (key === 'edit_reserve_service_time') {
			// 显示时间选择弹窗
			openPopup({
				visible: true,
				order: data,
				actionKey: key,
				onConfirm: async (popupData : any) => {
					console.log(popupData.reserve_service_time)
					if (!popupData || !popupData.reserve_service_time) {
						uni.showToast({ title: '请选择服务时间', icon: 'none' });
						return;
					}
					const date = new Date(popupData.reserve_service_time);
					// 获取年、月、日（月和日需补0）
					const year = date.getFullYear();
					const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份从0开始，+1后补0
					const day = String(date.getDate()).padStart(2, '0');

					// 获取时、分、秒（均需补0）
					const hours = String(date.getHours()).padStart(2, '0');
					const minutes = String(date.getMinutes()).padStart(2, '0');
					const seconds = String(date.getSeconds()).padStart(2, '0');

					const params = {
						order_id: data.order_id,
						reserve_service_time: `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
					};
					const res = await editServiceTime(params);
					uni.showToast({ title: res.msg, icon: 'none' });
					if (callback && typeof callback === 'function') {
						callback(); // 触发刷新
					}
					console.log(3)
					closePopup();
				}
			});
		}

		/**
		 * 报价
		 */
		if (key === 'submit_quote') {
			uni.navigateTo({
				url: '/addon/home_service/technician/pages/order/indent_order?order_id=' + data.id
			})
		}

		/**
		 * 抢单
		 */
		if (key === 'grab_order') {
			uni.navigateTo({
				url: '/addon/home_service/technician/pages/order/indent_order?order_id=' + data.id
			})
		}

		/**
		 * 修改报价
		 */
		if (key === 'modify_quotation') {
			uni.navigateTo({
				url: '/addon/home_service/technician/pages/order/indent_order?order_id=' + data.item_id + '&is_edit=1'
			})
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
							if (callback && typeof callback === 'function') {
								callback(); // 触发刷新
							}
						}).catch(() => {
							if (callback && typeof callback === 'function') {
								callback(); // 触发刷新
							}
						})
					}
				}
			})
		}
		
		/**
		 * 查看主订单
		 */
		if (key === 'view_main_order') {
			uni.navigateTo({
				url: '/addon/home_service/technician/pages/order/detail?order_id=' + (data.order_id || data.intent?.order_id)
			})
		}
		

	}
}

export default OrderMethods;