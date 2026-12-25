import envConfig from '@/utils/config'

/**
 * 用户端 4 个原生 tabBar 主页面（首页 / 分类 / 订单 / 我的）的首屏缓存状态。
 * 维度：site_id + 登录 token。switchTab 切回时若维度未变且未 dirty，则直接复用已渲染内容，不重复请求首屏接口。
 */
export type HomeServiceTabKey = 'index' | 'category' | 'order' | 'member'

export const HOME_SERVICE_USER_TAB_PATHS: Record<HomeServiceTabKey, string> = {
    index: '/addon/home_service/user/pages/index',
    category: '/addon/home_service/user/pages/goods/category',
    order: '/addon/home_service/user/pages/order/list',
    member: '/addon/home_service/user/pages/member/index'
}

interface TabCacheEntry {
    hasLoaded: boolean
    dirty: boolean
    signature: string
}

const entries: Record<string, TabCacheEntry> = {}

function readSiteId(): string {
    let siteId = ''
    // #ifdef H5
    const match = location.href.match(/\/wap\/(\d*)\//)
    match && (siteId = match[1])
    // #endif
    return siteId
}

/** 当前 site_id + token 维度签名 */
export function getHomeServiceTabSignature(): string {
    let site = ''
    try {
        site = String(readSiteId() || '')
    } catch (e) {
        site = ''
    }
    if (!site) {
        try {
            site = String(uni.getStorageSync('wap_site_id') || '')
        } catch (e) {}
    }
    let token = ''
    try {
        token = String(uni.getStorageSync(envConfig.VITE_REQUEST_STORAGE_TOKEN_KEY || 'wapToken') || '')
    } catch (e) {
        token = ''
    }
    return site + '|' + token
}

function entry(tab: HomeServiceTabKey): TabCacheEntry {
    if (!entries[tab]) entries[tab] = { hasLoaded: false, dirty: false, signature: '' }
    return entries[tab]
}

/** 是否需要重新拉取首屏：首次 / site_id 或登录态变化 / 业务写入后 dirty */
export function shouldReloadHomeServiceTab(tab: HomeServiceTabKey): boolean {
    const e = entry(tab)
    if (!e.hasLoaded) return true
    if (e.dirty) return true
    if (e.signature !== getHomeServiceTabSignature()) return true
    return false
}

/**
 * 判断并立即占用本次刷新：返回 true 表示调用方应重新拉数（同时标记为已加载、清除 dirty）。
 * 立即占用可避免 onLoad + 首次 onShow 连续触发时重复请求。
 */
export function consumeHomeServiceTabReload(tab: HomeServiceTabKey, force = false): boolean {
    const reload = force || shouldReloadHomeServiceTab(tab)
    if (reload) markHomeServiceTabLoaded(tab)
    return reload
}

export function markHomeServiceTabLoaded(tab: HomeServiceTabKey) {
    const e = entry(tab)
    e.hasLoaded = true
    e.dirty = false
    e.signature = getHomeServiceTabSignature()
}

/** 业务写入后标记 dirty（默认 4 个 Tab 全部） */
export function markHomeServiceTabsDirty(tabs?: HomeServiceTabKey[]) {
    const keys: HomeServiceTabKey[] = tabs && tabs.length ? tabs : ['index', 'category', 'order', 'member']
    keys.forEach((k) => {
        entry(k).dirty = true
    })
}

/** 这些 POST/PUT/DELETE 实际是读操作或埋点，不应触发 dirty */
const NON_WRITE_PATTERNS = [
    /member\/log/i,
    /browse/i,
    /calculate/i,
    /\/login/i,
    /weapp\/login/i
]

/** 请求层回调：成功的写请求（下单、支付、取消、评价、兑换、领券、改资料、退出等）标记 dirty */
export function noteHomeServiceWriteRequest(method: string, url: string) {
    const m = String(method || '').toUpperCase()
    if (m === 'GET' || !m) return
    const u = String(url || '')
    if (NON_WRITE_PATTERNS.some((re) => re.test(u))) return
    markHomeServiceTabsDirty()
}

/** switchTab 不能带 query：跳转前把参数暂存，目标 Tab 页 onShow 时读取 */
export const HOME_SERVICE_TAB_QUERY_KEYS: Record<string, string> = {
    category: 'home_service_category_jump',
    order: 'home_service_order_tab_jump'
}

export function stashHomeServiceTabQuery(path: string, query: Record<string, any>) {
    if (!query || !Object.keys(query).length) return
    if (path === HOME_SERVICE_USER_TAB_PATHS.category) {
        const payload: any = {
            goods_category: query.goods_category || query.curr_goods_category || query.category_id || '',
            pid: query.pid || query.parent_category_id || 0,
            category_path: query.category_path || ''
        }
        if (payload.goods_category || payload.pid || payload.category_path) {
            uni.setStorageSync(HOME_SERVICE_TAB_QUERY_KEYS.category, payload)
            entry('category').dirty = true
        }
    } else if (path === HOME_SERVICE_USER_TAB_PATHS.order) {
        if (query.order_status !== undefined) {
            uni.setStorageSync(HOME_SERVICE_TAB_QUERY_KEYS.order, { order_status: query.order_status })
            entry('order').dirty = true
        }
    }
}

/** 归一化路径：去 query、补前导 / */
export function normalizeHomeServiceRoutePath(url: string): { path: string; query: Record<string, string> } {
    let raw = String(url || '')
    const query: Record<string, string> = {}
    const qi = raw.indexOf('?')
    if (qi !== -1) {
        const qs = raw.slice(qi + 1)
        raw = raw.slice(0, qi)
        qs.split('&').forEach((pair) => {
            if (!pair) return
            const [k, v] = pair.split('=')
            try {
                query[decodeURIComponent(k)] = v === undefined ? '' : decodeURIComponent(v)
            } catch (e) {
                query[k] = v || ''
            }
        })
    }
    raw = raw.replace(/\/+/g, '/')
    if (!raw.startsWith('/')) raw = '/' + raw
    if (raw.length > 1 && raw.endsWith('/')) raw = raw.slice(0, -1)
    return { path: raw, query }
}

export function isHomeServiceUserTabPath(path: string): boolean {
    return Object.values(HOME_SERVICE_USER_TAB_PATHS).includes(path)
}
