import { computed, ref } from 'vue'
import request from '@/utils/request'
import { img } from '@/utils/common'

/**
 * 营销活动「选美术」H5 接入
 * 契约（CoreMarketingArtService）：
 * - GET home_service/marketing/art_style                -> data.config[activity]
 * - GET home_service/marketing/art_style?activity=xxx   -> data.config（单活动）
 * - GET home_service/lottery/:id / home_service/popup_coupons 内嵌 art_config
 * art_config: { activity, activity_name, art_style, theme_assets{bg_image,header_image,popup_bg_image,button_image,card_bg_image}, preserve_custom_award_image, preset{key,name,primary_color,secondary_color,bg_gradient,badge_color,art_pack_count} }
 */
export type MarketingArtActivity = 'lottery' | 'coupon_popup' | 'pintuan' | 'seckill' | 'giftcard' | 'insurance'
export type MarketingArtStyle = 'red_gold' | 'default' | 'fresh_green' | 'warm_orange' | 'custom'

export interface MarketingArtTheme {
    activity: MarketingArtActivity
    artStyle: MarketingArtStyle
    primary: string
    secondary: string
    gradient: string
    badge: string
    bgImage: string
    headerImage: string
    popupBgImage: string
    buttonImage: string
    cardBgImage: string
    /** 是否保持页面原有内置视觉（抽奖/券弹窗的 red_gold、其余活动的 default） */
    keepOriginal: boolean
}

const STYLE_KEYS: MarketingArtStyle[] = ['red_gold', 'default', 'fresh_green', 'warm_orange', 'custom']

const PRESET_FALLBACK: Record<MarketingArtStyle, { primary: string; secondary: string; gradient: string; badge: string }> = {
    red_gold: { primary: '#E5243B', secondary: '#FFD666', gradient: 'linear-gradient(180deg, #D91E36 0%, #9E0B22 100%)', badge: '#FFF3C4' },
    default: { primary: '', secondary: '#FFFFFF', gradient: '', badge: '#F5F6F8' },
    fresh_green: { primary: '#00B578', secondary: '#E8F8F2', gradient: 'linear-gradient(180deg, #00B578 0%, #008F5D 100%)', badge: '#E8F8F2' },
    warm_orange: { primary: '#FF6A00', secondary: '#FFF3E8', gradient: 'linear-gradient(180deg, #FF7A1A 0%, #E85200 100%)', badge: '#FFF3E8' },
    custom: { primary: '', secondary: '', gradient: '', badge: '' }
}

/** 与后端 defaultActivityConfig 一致：抽奖与首页券弹窗默认红金，其余默认经典 */
export const defaultArtStyle = (activity: MarketingArtActivity): MarketingArtStyle =>
    activity === 'lottery' || activity === 'coupon_popup' ? 'red_gold' : 'default'

const str = (v: any) => (typeof v === 'string' ? v.trim() : '')

export function resolveArtConfig(raw: any, activity: MarketingArtActivity): MarketingArtTheme {
    const src = raw && typeof raw === 'object' ? raw : {}
    let style = str(src.art_style) as MarketingArtStyle
    if (!STYLE_KEYS.includes(style)) style = defaultArtStyle(activity)
    const preset = src.preset && typeof src.preset === 'object' ? src.preset : {}
    const fb = PRESET_FALLBACK[style]
    const assets = src.theme_assets && typeof src.theme_assets === 'object' ? src.theme_assets : {}
    return {
        activity,
        artStyle: style,
        primary: str(preset.primary_color) || fb.primary,
        secondary: str(preset.secondary_color) || fb.secondary,
        gradient: str(preset.bg_gradient) || fb.gradient,
        badge: str(preset.badge_color) || fb.badge,
        bgImage: str(assets.bg_image),
        headerImage: str(assets.header_image),
        popupBgImage: str(assets.popup_bg_image),
        buttonImage: str(assets.button_image),
        cardBgImage: str(assets.card_bg_image),
        keepOriginal: style === defaultArtStyle(activity)
    }
}

/** 公开读取接口；失败时返回 null，由调用方兜底，不弹错误提示 */
export async function fetchMarketingArt(activity: MarketingArtActivity): Promise<any | null> {
    try {
        const res: any = await request.get('home_service/marketing/art_style', { activity }, { showErrorMessage: false } as any)
        const data = res?.data || {}
        const cfg = data.config
        if (cfg && typeof cfg === 'object') {
            if (cfg[activity] && typeof cfg[activity] === 'object') return cfg[activity]
            if (cfg.art_style !== undefined) return cfg
        }
        return null
    } catch (e) {
        return null
    }
}

const cssUrl = (path: string) => (path ? 'url("' + img(path).replace(/"/g, '%22') + '")' : '')

/** 生成页面根节点的 class 与 CSS 变量 */
export function artThemeBinding(theme: MarketingArtTheme) {
    const hasAsset = !!(theme.bgImage || theme.headerImage || theme.popupBgImage || theme.buttonImage || theme.cardBgImage)
    const themed = !theme.keepOriginal || (theme.artStyle === 'custom' && hasAsset)
    const primary = theme.primary || (theme.artStyle === 'red_gold' ? '#E5243B' : '')
    const vars: Record<string, string> = {}
    if (themed) {
        if (primary) vars['--mart-primary'] = primary
        if (theme.secondary) vars['--mart-secondary'] = theme.secondary
        if (theme.badge) vars['--mart-badge'] = theme.badge
        // custom 预设本身不带颜色：给出可读的中性深色渐变；default 预设不带颜色时跟随站点主题色（--primary-color）
        const gradient = theme.gradient
            || (primary ? 'linear-gradient(180deg, ' + primary + ' 0%, ' + primary + ' 100%)' : '')
            || (theme.artStyle === 'custom' ? 'linear-gradient(180deg, #5B6470 0%, #3D4450 100%)' : 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-help-color2) 100%)')
        vars['--mart-gradient'] = gradient
        if (!primary) vars['--mart-primary'] = theme.artStyle === 'custom' ? '#4B5563' : 'var(--primary-color)'
        if (theme.bgImage) vars['--mart-bg-image'] = cssUrl(theme.bgImage)
        if (theme.cardBgImage) vars['--mart-card-image'] = cssUrl(theme.cardBgImage)
        if (theme.buttonImage) vars['--mart-button-image'] = cssUrl(theme.buttonImage)
    }
    const classes = ['mart-art', 'mart-art-' + theme.artStyle]
    if (themed) classes.push('mart-themed')
    if (themed && theme.bgImage) classes.push('mart-has-bg')
    return { classes, vars, themed }
}

/**
 * 页面级组合：activity 对应活动；embedded 为业务接口内嵌的 art_config（优先）
 */
export function useMarketingArt(activity: MarketingArtActivity) {
    const theme = ref<MarketingArtTheme>(resolveArtConfig(null, activity))
    const loaded = ref(false)

    const apply = (raw: any) => {
        theme.value = resolveArtConfig(raw, activity)
        loaded.value = true
    }

    /** 优先使用内嵌 art_config，缺失时回退公开接口 */
    const applyEmbeddedOrFetch = async (embedded: any) => {
        if (embedded && typeof embedded === 'object' && embedded.art_style !== undefined) {
            apply(embedded)
            return
        }
        const remote = await fetchMarketingArt(activity)
        apply(remote)
    }

    const load = async () => {
        const remote = await fetchMarketingArt(activity)
        apply(remote)
    }

    const binding = computed(() => artThemeBinding(theme.value))
    const artClasses = computed(() => binding.value.classes)
    const artVars = computed(() => binding.value.vars)
    const artThemed = computed(() => binding.value.themed)
    const artHeaderSrc = computed(() => {
        const t = theme.value
        if (!binding.value.themed) return ''
        const src = t.headerImage || ''
        return src ? img(src) : ''
    })

    return { artTheme: theme, artLoaded: loaded, applyArt: apply, applyEmbeddedOrFetch, loadArt: load, artClasses, artVars, artThemed, artHeaderSrc }
}
