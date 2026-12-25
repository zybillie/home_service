import { ref, computed, watch, nextTick, onMounted, onUnmounted, type Ref } from 'vue'

/**
 * H5 下动态测量固定顶部区域（.base-nav 固定头部 + .tech-fixed-header 固定筛选条）的实际渲染底部，
 * 换算成 mescroll-body 需要的 padding-top，避免写死 px 在不同宽度下遮挡列表首项。
 * 只测量带标记的顶部栏，避免把加载遮罩、底部 tabbar 等 fixed 元素算进去。
 * 非 H5 端保持原有的固定偏移。
 */
export function useFixedHeaderOffset(fallback: Ref<number> | (() => number), ready?: Ref<any>, gapRpx = 16) {
	const measured = ref(0)
	const fallbackValue = () => typeof fallback === 'function' ? fallback() : Number(fallback.value) || 0
	let timers: any[] = []

	const measureOnce = () => {
		// #ifdef H5
		try {
			const body = document.querySelector('.mescroll-body') as HTMLElement | null
			if (!body) return
			const bars = Array.from(document.querySelectorAll('.base-nav, .tech-fixed-header')) as HTMLElement[]
			let bottom = 0
			bars.forEach((el) => {
				const cs = window.getComputedStyle(el)
				if (cs.display === 'none' || cs.visibility === 'hidden') return
				const r = el.getBoundingClientRect()
				if (r.height <= 0) return
				bottom = Math.max(bottom, r.bottom)
				Array.from(el.querySelectorAll('*')).forEach((child) => {
					const c = child as HTMLElement
					const ccs = window.getComputedStyle(c)
					if (ccs.display === 'none' || ccs.visibility === 'hidden' || ccs.position === 'fixed') return
					const cr = c.getBoundingClientRect()
					if (cr.height > 0 && cr.top < r.bottom + 40) bottom = Math.max(bottom, cr.bottom)
				})
			})
			if (bottom <= 0) return
			const bodyTop = body.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0)
			const gap = typeof uni.upx2px === 'function' ? uni.upx2px(gapRpx) : gapRpx / 2
			measured.value = Math.max(0, Math.ceil(bottom - bodyTop + gap))
		} catch (e) {}
		// #endif
	}

	const measure = () => {
		// #ifdef H5
		nextTick(() => {
			timers.forEach((t) => clearTimeout(t))
			timers = [30, 300, 1000].map((d) => setTimeout(measureOnce, d))
		})
		// #endif
	}

	const onResize = () => measure()

	onMounted(() => {
		measure()
		// #ifdef H5
		window.addEventListener('resize', onResize)
		window.addEventListener('orientationchange', onResize)
		// #endif
	})
	onUnmounted(() => {
		timers.forEach((t) => clearTimeout(t))
		// #ifdef H5
		window.removeEventListener('resize', onResize)
		window.removeEventListener('orientationchange', onResize)
		// #endif
	})
	if (ready) {
		watch(ready, () => measure())
	}

	const listTop = computed(() => {
		let v = fallbackValue() + 'px'
		// #ifdef H5
		if (measured.value > 0) v = measured.value + 'px'
		// #endif
		return v
	})

	return { listTop, measureFixedHeader: measure }
}
