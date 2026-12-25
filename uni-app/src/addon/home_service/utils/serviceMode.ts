/**
 * 订单「服务模式」统一解析（师傅端 / 门店端共用）
 *
 * 后端 CoreOrderServiceMode 枚举：buy 一口价 / reservation 预约 / card 次卡 / pintuan 拼团 / seckill 秒杀
 * 兼容扩展：on_site_quote 上门报价、demand 需求单（后端若后续吐出也能直接识别）
 * 旧单没有 service_mode 时按 is_card_order > activity_type > is_intent > buy_type 回退。
 */

export type ServiceModeKind = 'fixed' | 'quote' | 'demand' | 'card' | 'activity'

export interface ServiceModeInfo {
	mode: string
	name: string
	kind: ServiceModeKind
	/** 一口价类（明码标价，按规格结算） */
	isFixed: boolean
	/** 预约 / 上门报价 / 需求单类（上门检测后报价确认） */
	isQuote: boolean
	hint: string
}

const MODE_NAMES: Record<string, string> = {
	buy: '一口价',
	fixed_price: '一口价',
	reservation: '预约',
	on_site_quote: '上门报价',
	demand: '需求单',
	intent: '需求单',
	card: '次卡',
	pintuan: '拼团',
	seckill: '秒杀'
}

const HINTS: Record<ServiceModeKind, string> = {
	fixed: '一口价服务：明码标价，按所选规格结算',
	quote: '预约服务：师傅上门检测后按价目表报价，确认后再施工',
	demand: '需求单：师傅上门检测后按价目表报价，客户确认后再施工',
	card: '次卡服务：按客户已购次卡核销，按所选规格结算',
	activity: '活动订单：按活动价与所选规格结算'
}

const parseMaybe = (v: any) => {
	if (typeof v === 'string') {
		const s = v.trim()
		if (!s) return null
		if (s[0] === '[' || s[0] === '{') {
			try { return JSON.parse(s) } catch (e) { return null }
		}
	}
	return v
}

/** 从订单顶层 / item[0] / goods 中取字段 */
export const pickOrderField = (order: any, keys: string[]): any => {
	if (!order || typeof order !== 'object') return undefined
	const sources: any[] = [order]
	const item0 = Array.isArray(order.item) ? order.item[0] : (Array.isArray(order.order_item) ? order.order_item[0] : order.order_item)
	if (item0 && typeof item0 === 'object') sources.push(item0)
	if (order.goods && typeof order.goods === 'object') sources.push(order.goods)
	if (item0 && item0.goods && typeof item0.goods === 'object') sources.push(item0.goods)
	if (order.order && typeof order.order === 'object') sources.push(order.order)
	for (const src of sources) {
		for (const k of keys) {
			const v = src[k]
			if (v !== undefined && v !== null && v !== '') return v
		}
	}
	return undefined
}

const truthy = (v: any) => v === 1 || v === '1' || v === true

export const resolveServiceMode = (order: any): ServiceModeInfo => {
	const o = order || {}
	let mode = String(pickOrderField(o, ['service_mode']) ?? '').trim()
	if (mode === 'all') mode = ''
	if (!mode) {
		const act = String(pickOrderField(o, ['activity_type']) ?? '')
		if (truthy(pickOrderField(o, ['is_card_order']))) mode = 'card'
		else if (act === 'pintuan' || act === 'seckill') mode = act
		else if (truthy(pickOrderField(o, ['is_intent']))) mode = 'demand'
		else if (String(pickOrderField(o, ['buy_type']) ?? '') === 'reservation') mode = 'reservation'
		else mode = 'buy'
	}
	let kind: ServiceModeKind = 'fixed'
	if (mode === 'reservation' || mode === 'on_site_quote') kind = 'quote'
	else if (mode === 'demand' || mode === 'intent') kind = 'demand'
	else if (mode === 'card') kind = 'card'
	else if (mode === 'pintuan' || mode === 'seckill') kind = 'activity'
	const backendName = String(pickOrderField(o, ['service_mode_name']) ?? '').trim()
	const name = backendName || MODE_NAMES[mode] || '一口价'
	let hint = HINTS[kind]
	if (mode === 'on_site_quote') hint = '上门报价服务：师傅上门检测后按价目表报价，确认后再施工'
	return {
		mode,
		name,
		kind,
		isFixed: kind === 'fixed' || kind === 'card' || kind === 'activity',
		isQuote: kind === 'quote' || kind === 'demand',
		hint
	}
}

/** 解析动态表单快照（兼容 JSON 字符串、对象字典、订单顶层与 item[0]） */
export const readFormSnapshot = (order: any): any[] => {
	let snap: any = pickOrderField(order, ['form_snapshot'])
	snap = parseMaybe(snap)
	if (snap && !Array.isArray(snap) && typeof snap === 'object') snap = Object.values(snap)
	if (!Array.isArray(snap)) return []
	return snap.filter((x: any) => x && typeof x === 'object' && (x.label || x.key))
}

export const readFormExtraMoney = (order: any): number => {
	const v = pickOrderField(order, ['form_extra_money'])
	const n = Number(v)
	return isNaN(n) ? 0 : n
}

/** 商品配置的增项参考价目（additional_manage_list） */
export const readAdditionalManageList = (order: any): any[] => {
	let arr: any = pickOrderField(order, ['additional_manage_list', 'additional_manage'])
	arr = parseMaybe(arr)
	if (!Array.isArray(arr)) return []
	return arr.filter((x: any) => x && (x.name || x.title))
}

/** 列表卡片摘要标签：优先 form_tags，缺省时从 form_snapshot 提取前 limit 条 */
export const buildFormTags = (order: any, limit = 4): string[] => {
	let tags: any = pickOrderField(order, ['form_tags'])
	tags = parseMaybe(tags)
	let out: string[] = []
	if (Array.isArray(tags)) {
		out = tags.map((x: any) => (typeof x === 'string' ? x : (x?.label || x?.text || ''))).filter(Boolean)
	}
	if (!out.length) {
		for (const it of readFormSnapshot(order)) {
			const type = String(it.type || '')
			const extra = Number(it.extra_price) || 0
			const dv = it.display_value !== undefined && it.display_value !== null && it.display_value !== ''
				? String(it.display_value)
				: (Array.isArray(it.raw_value) ? it.raw_value.join('、') : String(it.raw_value ?? ''))
			if (type === 'image') {
				const imgs = Array.isArray(parseMaybe(it.images)) ? parseMaybe(it.images) : []
				if (imgs.length) out.push((it.label || '图片') + '·' + imgs.length + '张')
				continue
			}
			if (!dv) continue
			if (type === 'stepper') {
				if (Number(it.raw_value) > 0) out.push(extra > 0 ? (it.label + '·' + dv + '(+¥' + extra.toFixed(2) + ')') : dv)
				continue
			}
			if (type === 'checkbox') {
				out.push(dv + (extra > 0 ? '(+¥' + extra.toFixed(2) + ')' : ''))
				continue
			}
			out.push(dv.length > 20 ? dv.slice(0, 20) + '…' : dv)
		}
	}
	return Array.from(new Set(out)).slice(0, limit)
}
