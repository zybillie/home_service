import { getSiteId, currRoute } from '@/utils/common'
import useConfigStore from '@/stores/config'
import { getActiveAddonPageRoute } from '@/utils/addon-page-route'
import {
    HOME_SERVICE_USER_TAB_PATHS,
    normalizeHomeServiceRoutePath,
    isHomeServiceUserTabPath,
    stashHomeServiceTabQuery
} from '@/utils/homeServiceTabCache'

/**
 * 用户端原生 tabBar：按站点主题色设置选中色与选中图标，并控制原生 tabBar 仅在 4 个用户端主 Tab 页显示。
 * 旧版 pages.json 中 app/pages/index/index、app/pages/index/nosite 仅作为隐藏的占位 tabBar 页，本次改为 4 个用户端主 Tab。
 */
const TAB_ITEMS = [
    { key: 'home', path: HOME_SERVICE_USER_TAB_PATHS.index },
    { key: 'category', path: HOME_SERVICE_USER_TAB_PATHS.category },
    { key: 'order', path: HOME_SERVICE_USER_TAB_PATHS.order },
    { key: 'member', path: HOME_SERVICE_USER_TAB_PATHS.member }
]


// #ifdef H5
/**
 * H5 分包运行时的 tabBar 配置里图标是相对路径 static/tabbar/...，会被解析到 /wap/<site_id>/static/tabbar/ 而失败。
 * 这里把 tabBar 图标统一改到路由 base（/wap/）下的 /wap/static/tabbar/。小程序端不编译此段，仍使用本地路径。
 */
let tabBarIconObserver: MutationObserver | null = null
function fixHomeServiceTabBarIconSrc() {
    try {
        if (typeof document === 'undefined') return
        const base = String((import.meta as any).env?.BASE_URL || '/wap/')
        const prefix = base.endsWith('/') ? base : base + '/'
        document.querySelectorAll('.uni-tabbar img, .uni-tabbar__icon img').forEach((el) => {
            const img = el as HTMLImageElement
            const src = img.getAttribute('src') || ''
            const m = src.match(/(?:^|\/)static\/tabbar\/([^/?#]+\.png)(?:[?#].*)?$/)
            if (!m) return
            const want = prefix + 'static/tabbar/' + m[1]
            if (src !== want) img.setAttribute('src', want)
        })
        if (!tabBarIconObserver && typeof MutationObserver !== 'undefined' && document.body) {
            tabBarIconObserver = new MutationObserver(() => fixHomeServiceTabBarIconSrc())
            tabBarIconObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] })
        }
    } catch (e) {}
}
function scheduleFixHomeServiceTabBarIconSrc() {
    fixHomeServiceTabBarIconSrc()
    setTimeout(fixHomeServiceTabBarIconSrc, 80)
    setTimeout(fixHomeServiceTabBarIconSrc, 300)
}
// #endif
// #ifndef H5
function scheduleFixHomeServiceTabBarIconSrc() {}
// #endif

let lastApplied = ''

export function currentHomeServiceRoute(): string {
    let route = ''
    try {
        route = String(getActiveAddonPageRoute() || '')
    } catch (e) {
        route = ''
    }
    if (!route) {
        try {
            route = String(currRoute() || '')
        } catch (e) {
            route = ''
        }
    }
    return normalizeHomeServiceRoutePath(route).path
}

export function isOnHomeServiceUserTabPage(): boolean {
    return isHomeServiceUserTabPath(currentHomeServiceRoute())
}

function currentSiteId(): string {
    try {
        return String(getSiteId('') || '')
    } catch (e) {
        return ''
    }
}

/** 选中色：100001 万师傅橙红、100002 轻喜青绿，其余站点跟随站点主题色 */
export function resolveHomeServiceTabSelectedColor(): { color: string; icon: 'orange' | 'teal' | 'default' } {
    const sid = currentSiteId()
    if (sid === '100001') return { color: '#FF4D2D', icon: 'orange' }
    if (sid === '100002') return { color: '#16A394', icon: 'teal' }
    let color = ''
    try {
        const theme: any = useConfigStore().themeColor
        color = theme && theme['--primary-color'] ? String(theme['--primary-color']) : ''
    } catch (e) {}
    if (!/^#[0-9a-fA-F]{6}$/.test(color)) {
        try {
            const stored = uni.getStorageSync('current_theme_color')
            const obj = stored ? (typeof stored === 'string' ? JSON.parse(stored) : stored) : null
            if (obj && obj['--primary-color']) color = String(obj['--primary-color'])
        } catch (e) {}
    }
    if (!/^#[0-9a-fA-F]{6}$/.test(color)) color = '#333333'
    const upper = color.toUpperCase()
    return { color, icon: upper === '#FF4D2D' ? 'orange' : upper === '#16A394' ? 'teal' : 'default' }
}

function safeCall(fn: () => any) {
    try {
        const ret = fn()
        if (ret && typeof ret.catch === 'function') ret.catch(() => {})
    } catch (e) {}
}

/** 在用户端主 Tab 页上应用主题色（非 tabBar 页调用会被 try/catch 吞掉） */
export function applyHomeServiceNativeTabBarStyle(force = false) {
    if (!isOnHomeServiceUserTabPage()) return
    const { color, icon } = resolveHomeServiceTabSelectedColor()
    const stamp = currentSiteId() + '|' + color + '|' + icon
    safeCall(() => uni.showTabBar({ animation: false, fail: () => {} } as any))
    scheduleFixHomeServiceTabBarIconSrc()
    if (!force && stamp === lastApplied) return
    lastApplied = stamp
    safeCall(() =>
        uni.setTabBarStyle({
            color: '#8A8F99',
            selectedColor: color,
            backgroundColor: '#FFFFFF',
            borderStyle: 'black',
            fail: () => {}
        } as any)
    )
    TAB_ITEMS.forEach((item, index) => {
        const suffix = icon === 'default' ? '-active' : '-active-' + icon
        safeCall(() =>
            uni.setTabBarItem({
                index,
                selectedIconPath: '/static/tabbar/' + item.key + suffix + '.png',
                fail: () => {}
            } as any)
        )
    })
}

/** 目标路由变化时同步原生 tabBar 显隐：仅 4 个用户端主 Tab 页显示 */
export function syncHomeServiceNativeTabBarVisibility(targetPath?: string) {
    const path = targetPath ? normalizeHomeServiceRoutePath(targetPath).path : currentHomeServiceRoute()
    if (isHomeServiceUserTabPath(path)) {
        safeCall(() => uni.showTabBar({ animation: false, fail: () => {} } as any))
        // 页面栈切换完成后再应用一次样式（switchTab 过程中调用可能早于 tabBar 就绪）
        setTimeout(() => applyHomeServiceNativeTabBarStyle(), 60)
        scheduleFixHomeServiceTabBarIconSrc()
    } else {
        safeCall(() => uni.hideTabBar({ animation: false, fail: () => {} } as any))
    }
}

/** Tab 页 onShow 调用 */
export function onHomeServiceUserTabShow() {
    safeCall(() => uni.showTabBar({ animation: false, fail: () => {} } as any))
    applyHomeServiceNativeTabBarStyle()
    setTimeout(() => applyHomeServiceNativeTabBarStyle(), 120)
    scheduleFixHomeServiceTabBarIconSrc()
}

let interceptorInstalled = false
/** 直接调用 uni.navigateTo / redirectTo / reLaunch 跳 4 个主 Tab 页时，统一改为 switchTab（switchTab 不能带 query，参数先暂存） */
export function installHomeServiceTabRouteInterceptor() {
    if (interceptorInstalled) return
    interceptorInstalled = true
    const invoke = (args: any) => {
        try {
            if (!args || !args.url) return
            const { path, query } = normalizeHomeServiceRoutePath(args.url)
            if (!isHomeServiceUserTabPath(path)) return
            stashHomeServiceTabQuery(path, query)
            uni.switchTab({
                url: path,
                success: args.success,
                fail: args.fail,
                complete: args.complete
            } as any)
            return false
        } catch (e) {}
    }
    ;['navigateTo', 'redirectTo', 'reLaunch'].forEach((api) => {
        try {
            uni.addInterceptor(api, { invoke })
        } catch (e) {}
    })
}
