import request from '@/utils/request'

export type MarketingArtActivity = 'lottery' | 'coupon_popup' | 'pintuan' | 'seckill' | 'giftcard' | 'insurance'

export interface MarketingArtThemeAssets {
    bg_image: string
    header_image: string
    popup_bg_image: string
    button_image: string
    card_bg_image: string
}

export interface MarketingArtPreset {
    key: string
    name: string
    desc: string
    primary_color: string
    secondary_color: string
    bg_gradient: string
    badge_color: string
    art_pack_count: number
}

export interface MarketingArtConfig {
    activity: string
    activity_name: string
    art_style: string
    theme_assets: MarketingArtThemeAssets
    preserve_custom_award_image: number
    preset?: MarketingArtPreset
}

/** 读取营销活动素材风格（可按 activity 取单项） */
export function getMarketingArtStyle(activity?: MarketingArtActivity) {
    return request.get('home_service/marketing/art_style', { params: activity ? { activity } : {} })
}

/** 保存单个营销活动的素材风格 */
export function saveMarketingArtStyle(data: { activity: MarketingArtActivity, art_style: string, theme_assets?: Partial<MarketingArtThemeAssets> }) {
    return request.put('home_service/marketing/art_style', data, { showErrorMessage: true, showSuccessMessage: true })
}

