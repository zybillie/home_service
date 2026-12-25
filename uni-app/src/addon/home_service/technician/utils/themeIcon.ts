/**
 * 师傅端主题图标着色（H5）：把原蓝色（#004FFF 系）PNG 图标中的蓝色像素替换为站点主题色，
 * 保留黑色图形、透明区域与抗锯齿边缘，返回 dataURL；失败时回退原图。
 */
import useConfigStore from '@/stores/config'

const cache: Record<string, string> = {}
const pending: Record<string, Promise<string>> = {}

function parseColor(c: string): [number, number, number] | null {
	const s = String(c || '').trim()
	let m = s.match(/^#([0-9a-f]{3})$/i)
	if (m) {
		const h = m[1]
		return [parseInt(h[0] + h[0], 16), parseInt(h[1] + h[1], 16), parseInt(h[2] + h[2], 16)]
	}
	m = s.match(/^#([0-9a-f]{6})$/i)
	if (m) {
		const h = m[1]
		return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
	}
	m = s.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i)
	if (m) return [Number(m[1]), Number(m[2]), Number(m[3])]
	return null
}

/** 读取当前站点主题色（优先已注入的 CSS 变量，其次配置缓存） */
export function getTechnicianThemeColor(): string {
	// #ifdef H5
	try {
		// 站点主题色以内联 CSS 变量形式挂在页面根节点（themeColor()），body 上只有默认值 #007aff，不能取 body
		const styled = Array.from(document.querySelectorAll('[style*="--primary-color"]')) as HTMLElement[]
		for (const el of styled) {
			const v = getComputedStyle(el).getPropertyValue('--primary-color').trim()
			if (parseColor(v)) return v
		}
	} catch (e) {}
	// #endif
	try {
		const theme: any = useConfigStore().themeColor
		if (theme && parseColor(theme['--primary-color'])) return String(theme['--primary-color'])
	} catch (e) {}
	try {
		const stored = uni.getStorageSync('current_theme_color')
		const obj = stored ? (typeof stored === 'string' ? JSON.parse(stored) : stored) : null
		if (obj && parseColor(obj['--primary-color'])) return String(obj['--primary-color'])
	} catch (e) {}
	return ''
}

export function tintTechnicianThemeIcon(src: string, color?: string): Promise<string> {
	// #ifdef H5
	const target = parseColor(color || getTechnicianThemeColor())
	if (!src || !target) return Promise.resolve(src)
	const key = src + '|' + target.join(',')
	if (cache[key]) return Promise.resolve(cache[key])
	if (pending[key]) return pending[key]
	pending[key] = new Promise<string>((resolve) => {
		try {
			const image = new Image()
			image.crossOrigin = 'anonymous'
			image.onload = () => {
				try {
					const w = image.naturalWidth || image.width
					const h = image.naturalHeight || image.height
					const canvas = document.createElement('canvas')
					canvas.width = w
					canvas.height = h
					const ctx = canvas.getContext('2d')
					if (!ctx || !w || !h) return resolve(src)
					ctx.drawImage(image, 0, 0)
					const imgData = ctx.getImageData(0, 0, w, h)
					const d = imgData.data
					for (let i = 0; i < d.length; i += 4) {
						if (d[i + 3] === 0) continue
						const r = d[i], g = d[i + 1], b = d[i + 2]
						const max = Math.max(r, g, b), min = Math.min(r, g, b)
						// 蓝色权重：蓝色通道明显高于红/绿，且不是黑色/灰色/白色
						const blue = b - Math.max(r, g)
						if (blue <= 40 || max - min < 40) continue
						const k = Math.min(1, blue / 200)
						d[i] = Math.round(r + (target[0] - r) * k)
						d[i + 1] = Math.round(g + (target[1] - g) * k)
						d[i + 2] = Math.round(b + (target[2] - b) * k)
					}
					ctx.putImageData(imgData, 0, 0)
					const url = canvas.toDataURL('image/png')
					cache[key] = url
					resolve(url)
				} catch (e) {
					resolve(src)
				}
			}
			image.onerror = () => resolve(src)
			image.src = src
		} catch (e) {
			resolve(src)
		}
		}).finally(() => { delete pending[key] })
	return pending[key]
	// #endif
	// #ifndef H5
	return Promise.resolve(src)
	// #endif
}
