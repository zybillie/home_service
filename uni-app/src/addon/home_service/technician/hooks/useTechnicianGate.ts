import { ref } from 'vue'
import { getToken } from '@/utils/common'
import { getTechnicianInfo } from '@/addon/home_service/technician/api/technician'

export type TechnicianGateMode = 'checking' | 'ok' | 'no' | 'guest'

/**
 * 师傅端统一身份判断：
 * - guest：未登录
 * - no：已登录但不是认证师傅（后端返回 HOME_SERVICE_TECHNICIAN_NOT_EXIST 等）
 * - ok：认证师傅
 * 所有请求都带 catch，避免未处理的 Promise 拒绝触发 pageerror("Object")。
 */
export function useTechnicianGate() {
	const techGate = ref<TechnicianGateMode>('checking')
	const checkTechnician = (): Promise<boolean> => {
		if (!getToken()) {
			techGate.value = 'guest'
			return Promise.resolve(false)
		}
		return getTechnicianInfo().then((res: any) => {
			const d = res && res.data
			const ok = !!(d && !Array.isArray(d) && (d.id || d.technician_id || d.member_id || d.real_name))
			techGate.value = ok ? 'ok' : 'no'
			return ok
		}).catch(() => {
			techGate.value = getToken() ? 'no' : 'guest'
			return false
		})
	}
	return { techGate, checkTechnician }
}
