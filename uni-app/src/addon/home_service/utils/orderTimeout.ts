/**
 * 师傅端订单超时判断与文案（列表 / 详情共用）
 * 优先使用后端 time_reminder（type=timeout），兼容后端后续新增的 is_timeout / timeout_seconds 等字段，
 * 最后按 reserve_service_time_stamp 本地兜底计算。
 */
const toSeconds = (v: any): number => {
	const n = Number(v)
	if (!n || isNaN(n)) {
		if (typeof v === 'string' && v) {
			const t = new Date(v.replace(/-/g, '/')).getTime()
			return isNaN(t) ? 0 : Math.floor(t / 1000)
		}
		return 0
	}
	return n > 1e12 ? Math.floor(n / 1000) : n
}

const statusOf = (order: any): string => String(order?.order_status_info?.status || order?.order_status || '')

export const isOrderTimeout = (order: any): boolean => {
	if (!order) return false
	const tr = order.time_reminder
	if (tr && (tr.type === 'timeout' || (typeof tr.text === 'string' && tr.text.indexOf('已超时') >= 0))) return true
	if (order.is_timeout !== undefined && order.is_timeout !== null && order.is_timeout !== '') return Number(order.is_timeout) === 1
	if (Number(order.timeout) === 1) return true
	const st = statusOf(order)
	if (st !== 'wait_service' && st !== 'wait_dispatch') return false
	const reserve = toSeconds(order.reserve_service_time_stamp || order.reserve_service_time)
	return reserve > 0 && Math.floor(Date.now() / 1000) > reserve
}

const fmtDuration = (seconds: number): string => {
	const s = Math.max(0, Math.floor(seconds))
	const days = Math.floor(s / 86400)
	const hours = Math.floor((s % 86400) / 3600)
	const minutes = Math.floor((s % 3600) / 60)
	let out = ''
	if (days) out += `${days}天`
	if (hours || days) out += `${hours}小时`
	out += `${minutes}分`
	return out
}

export const orderTimeoutText = (order: any): string => {
	if (!isOrderTimeout(order)) return ''
	// 后端统一字段 timeout_text（如「已超时 10小时37分」）优先
	const bt = typeof order.timeout_text === 'string' ? order.timeout_text.trim() : ''
	if (bt) return bt.indexOf('已超时') === 0 ? bt : '已超时 ' + bt.replace(/^您?已超时/, '').trim()
	const now = Math.floor(Date.now() / 1000)
	let seconds = 0
	if (order.timeout_seconds) seconds = Number(order.timeout_seconds) || 0
	const reserve = toSeconds(order.reserve_service_time_stamp)
	if (!seconds && reserve > 0 && now > reserve) seconds = now - reserve
	if (!seconds && order.time_reminder && Array.isArray(order.time_reminder.time_array)) {
		// time_array 形如 [{value, unit}] 或 [天, 时, 分]
		const arr = order.time_reminder.time_array
		const nums = arr.map((x: any) => Number(typeof x === 'object' ? (x?.value ?? x?.num ?? 0) : x) || 0)
		if (nums.length >= 3) {
			const [d, h, m] = nums.length >= 4 ? [nums[0], nums[1], nums[2]] : nums
			seconds = d * 86400 + h * 3600 + m * 60
		}
	}
	if (!seconds && typeof order.time_reminder?.text === 'string') {
		const t = order.time_reminder.text
		const d = /(\d+)天/.exec(t)
		const h = /(\d+)小时/.exec(t)
		const m = /(\d+)分/.exec(t)
		seconds = (d ? +d[1] : 0) * 86400 + (h ? +h[1] : 0) * 3600 + (m ? +m[1] : 0) * 60
	}
	return seconds > 0 ? `已超时 ${fmtDuration(seconds)}` : '已超时'
}
