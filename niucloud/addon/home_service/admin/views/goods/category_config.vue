<template>
    <div class="main-container category-config-page">
        <el-card class="box-card !border-none" shadow="never" v-loading="loading">
            <div class="flex justify-between items-center mb-[20px]">
                <div>
                    <span class="text-page-title">{{ pageName }}</span>
                    <p class="text-[12px] text-[#909399] mt-[6px]">
                        为当前站点配置 H5 / 小程序「服务分类」页面的排版模板、顶部搜索、横幅广告、底部客服悬浮条与主题色，保存后前端实时生效。
                    </p>
                </div>
            </div>

            <!-- 1. 可视化排版选择器 -->
            <div class="section-block mb-[24px]">
                <h3 class="panel-title !text-[15px] mb-[14px]">一、选择分类页排版模板</h3>
                <div class="template-grid">
                    <div
                        v-for="tpl in templateOptions"
                        :key="tpl.value"
                        class="template-card"
                        :class="{ 'is-active': formData.template === tpl.value }"
                        @click="selectTemplate(tpl.value)"
                    >
                        <div class="template-card__badge" v-if="formData.template === tpl.value">
                            <el-icon><Check /></el-icon> 当前选中
                        </div>

                        <!-- 手机排版预览示意图 -->
                        <div class="phone-wireframe" :class="'tpl-' + tpl.value">
                            <div class="wf-statusbar">
                                <span>9:41</span>
                                <span class="wf-pill"></span>
                            </div>

                            <!-- 原版默认预览 -->
                            <template v-if="tpl.value === 'default'">
                                <div class="wf-header wf-header--center">服务分类</div>
                                <div class="wf-search"><span>🔍 搜索服务项目</span></div>
                                <div class="wf-body wf-body--split">
                                    <div class="wf-left">
                                        <div class="wf-left-item is-on-default">保洁清洗</div>
                                        <div class="wf-left-item">家电维修</div>
                                        <div class="wf-left-item">上门安装</div>
                                        <div class="wf-left-item">管道疏通</div>
                                        <div class="wf-left-item">保姆月嫂</div>
                                    </div>
                                    <div class="wf-right">
                                        <div class="wf-card-row" v-for="i in 3" :key="i">
                                            <div class="wf-thumb"></div>
                                            <div class="wf-lines">
                                                <div class="wf-line wf-line--lg"></div>
                                                <div class="wf-line wf-line--sm"></div>
                                                <div class="wf-price">¥88</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </template>

                            <!-- 万师傅风格预览 -->
                            <template v-else-if="tpl.value === 'wanshifu'">
                                <div class="wf-search wf-search--wsf">
                                    <span class="wf-city">崇川区▾</span>
                                    <span>打孔/开孔</span>
                                </div>
                                <div class="wf-top-cats">
                                    <div class="wf-top-cat is-on-wsf">
                                        <div class="wf-circle"></div>
                                        <span>安装</span>
                                    </div>
                                    <div class="wf-top-cat">
                                        <div class="wf-circle"></div>
                                        <span>维修</span>
                                    </div>
                                    <div class="wf-top-cat">
                                        <div class="wf-circle"></div>
                                        <span>清洗</span>
                                    </div>
                                    <div class="wf-top-cat">
                                        <div class="wf-circle"></div>
                                        <span>修缮</span>
                                    </div>
                                    <div class="wf-top-cat">
                                        <div class="wf-circle"></div>
                                        <span>展开</span>
                                    </div>
                                </div>
                                <div class="wf-body wf-body--split wf-body--wsf">
                                    <div class="wf-left wf-left--wsf">
                                        <div class="wf-left-item is-on-wsf">热门服务</div>
                                        <div class="wf-left-item">家电安装</div>
                                        <div class="wf-left-item">电路灯具</div>
                                        <div class="wf-left-item">家具安装</div>
                                    </div>
                                    <div class="wf-right">
                                        <div class="wf-grid3">
                                            <div class="wf-grid3-item" v-for="i in 6" :key="i">
                                                <div class="wf-grid3-img"></div>
                                                <div class="wf-grid3-txt"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="wf-float-bar">没找到想要的服务？试试联系客服&gt;</div>
                            </template>

                            <!-- 轻喜到家风格预览 -->
                            <template v-else>
                                <div class="wf-header wf-header--center">全部商品</div>
                                <div class="wf-search wf-search--qx">
                                    <span>🔍 37元找特惠保洁</span>
                                    <span class="wf-mic">🎙</span>
                                </div>
                                <div class="wf-body wf-body--split">
                                    <div class="wf-left wf-left--qx">
                                        <div class="wf-left-item is-on-qx">热销TOP</div>
                                        <div class="wf-left-item">家庭保洁</div>
                                        <div class="wf-left-item">星保姆</div>
                                        <div class="wf-left-item">家电清洗</div>
                                        <div class="wf-left-item">好物优品</div>
                                    </div>
                                    <div class="wf-right">
                                        <div class="wf-banner-qx">活动主推横幅</div>
                                        <div class="wf-sec-title">— 热门精选 —</div>
                                        <div class="wf-grid3">
                                            <div class="wf-grid3-item" v-for="i in 6" :key="i">
                                                <div class="wf-grid3-img wf-grid3-img--qx"></div>
                                                <div class="wf-grid3-txt"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </template>

                            <div class="wf-tabbar">
                                <span>首页</span>
                                <span class="is-cur">分类</span>
                                <span>订单</span>
                                <span>我的</span>
                            </div>
                        </div>

                        <div class="template-card__info">
                            <div class="template-card__title">{{ tpl.label }}</div>
                            <div class="template-card__desc">{{ tpl.desc }}</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 2. 可配置项表单 + 实时参数预览 -->
            <div class="config-layout">
                <div class="config-form-wrap">
                    <div class="flex items-center justify-between mb-[14px]">
                        <h3 class="panel-title !text-[15px] !mb-0">二、页面文案与元素配置</h3>
                        <el-button link type="primary" @click="applyTemplateDefaults(formData.template)">
                            恢复「{{ currentTemplateLabel }}」默认推荐值
                        </el-button>
                    </div>

                    <el-form :model="formData" label-width="145px" ref="formRef" class="page-form !px-0">
                        <el-form-item label="页面标题">
                            <el-input
                                v-model.trim="formData.page_title"
                                placeholder="例如：服务分类 / 全部服务 / 全部商品"
                                maxlength="20"
                                show-word-limit
                                class="!w-[360px]"
                                clearable
                            />
                        </el-form-item>

                        <el-form-item label="搜索框提示文案">
                            <el-input
                                v-model.trim="formData.search_placeholder"
                                placeholder="请输入搜索框占位提示词"
                                maxlength="40"
                                show-word-limit
                                class="!w-[360px]"
                                clearable
                            />
                        </el-form-item>

                        <el-form-item label="左侧导航样式">
                            <el-radio-group v-model="formData.left_nav_style">
                                <el-radio label="default">默认主题高亮</el-radio>
                                <el-radio label="green_bar">万师傅绿条高亮</el-radio>
                                <el-radio label="blue_bar">轻喜蓝条高亮</el-radio>
                            </el-radio-group>
                        </el-form-item>

                        <el-form-item label="右侧商品网格列数">
                            <el-radio-group v-model="formData.grid_columns">
                                <el-radio :label="2">2 列</el-radio>
                                <el-radio :label="3">3 列（推荐）</el-radio>
                                <el-radio :label="4">4 列</el-radio>
                            </el-radio-group>
                        </el-form-item>

                        <el-form-item label="主题强调色">
                            <div class="flex items-center gap-[10px]">
                                <el-color-picker v-model="formData.primary_color" />
                                <el-input v-model.trim="formData.primary_color" class="!w-[140px]" placeholder="#1677FF" />
                            </div>
                        </el-form-item>

                        <el-form-item label="顶部城市选择">
                            <el-switch v-model="formData.show_city_selector" />
                            <el-input
                                v-if="formData.show_city_selector"
                                v-model.trim="formData.default_city"
                                placeholder="默认城市/区县，如：崇川区"
                                class="!w-[180px] ml-[12px]"
                                clearable
                            />
                        </el-form-item>

                        <el-form-item label="顶部横排一级分类">
                            <el-switch v-model="formData.show_top_level_bar" />
                            <span class="ml-[10px] text-[12px] text-[#909399]">开启后顶部展示横向一级图标栏（万师傅风格默认开启）</span>
                        </el-form-item>

                        <el-divider content-position="left">顶部横幅设置</el-divider>

                        <el-form-item label="显示顶部横幅">
                            <el-switch v-model="formData.show_banner" />
                            <span class="ml-[10px] text-[12px] text-[#909399]">
                                开启后在右侧商品网格顶部展示营销/专题横幅图
                            </span>
                        </el-form-item>

                        <el-form-item label="顶部横幅图片" v-if="formData.show_banner">
                            <div>
                                <upload-image v-model="formData.banner_img" :limit="1" />
                                <div class="mt-[8px]">
                                    <el-input
                                        v-model.trim="formData.banner_img"
                                        placeholder="支持从后台素材库选图或填写 COS 图片链接"
                                        class="!w-[380px]"
                                        clearable
                                    />
                                </div>
                                <div class="form-tip">建议尺寸 520×180px，支持后台素材库 / 腾讯云 COS 选图。</div>
                            </div>
                        </el-form-item>

                        <el-form-item label="横幅跳转链接" v-if="formData.show_banner">
                            <el-input
                                v-model.trim="formData.banner_link"
                                placeholder="例如：/addon/home_service/user/pages/goods/list"
                                class="!w-[380px]"
                                clearable
                            />
                        </el-form-item>

                        <el-divider content-position="left">底部客服条与浮标</el-divider>

                        <el-form-item label="显示底部客服条">
                            <el-switch v-model="formData.show_service_bar" />
                            <span class="ml-[10px] text-[12px] text-[#909399]">
                                开启后在 TabBar 上方展示单行客服引导条
                            </span>
                        </el-form-item>

                        <el-form-item label="客服悬浮条文案" v-if="formData.show_service_bar">
                            <el-input
                                v-model.trim="formData.service_bar_text"
                                placeholder="例如：没找到想要的服务？试试联系客服>"
                                maxlength="40"
                                show-word-limit
                                class="!w-[360px]"
                                clearable
                            />
                            <div class="form-tip">建议控制在 22 字以内，保证移动端单行不折行。</div>
                        </el-form-item>

                        <el-form-item label="显示购物车浮标">
                            <el-switch v-model="formData.show_cart_fab" />
                        </el-form-item>
                    </el-form>
                </div>

                <!-- 右侧实时配置预览卡 -->
                <div class="config-summary-card">
                    <div class="summary-title">当前生效配置预览</div>
                    <div class="summary-phone">
                        <div class="sp-top">{{ formData.page_title || '服务分类' }}</div>
                        <div class="sp-search">
                            <span v-if="formData.show_city_selector" class="sp-city">{{ formData.default_city || '崇川区' }}▾</span>
                            <span>🔍 {{ formData.search_placeholder || '搜索服务项目' }}</span>
                        </div>
                        <div class="sp-top-bar" v-if="formData.show_top_level_bar">
                            <span class="sp-chip" :style="{ background: formData.primary_color || '#00B36B', color: '#fff' }">安装</span>
                            <span class="sp-chip">维修</span>
                            <span class="sp-chip">清洗</span>
                            <span class="sp-chip">修缮</span>
                        </div>
                        <div class="sp-banner" v-if="formData.show_banner">
                            <img v-if="formData.banner_img" :src="img(formData.banner_img)" alt="banner" />
                            <span v-else>顶部横幅占位（未选图）</span>
                        </div>
                        <div class="sp-body">
                            <div class="sp-nav" :class="'nav-' + formData.left_nav_style">
                                <div class="sp-nav-item is-active" :style="{ color: formData.primary_color || undefined }">一级分类</div>
                                <div class="sp-nav-item">二级类目</div>
                                <div class="sp-nav-item">热门服务</div>
                            </div>
                            <div class="sp-grid" :style="{ gridTemplateColumns: `repeat(${formData.grid_columns || 3}, 1fr)` }">
                                <div class="sp-cell" v-for="n in 6" :key="n"></div>
                            </div>
                        </div>
                        <div class="sp-service-bar" v-if="formData.show_service_bar">
                            {{ formData.service_bar_text || '没找到想要的服务？试试联系客服>' }}
                        </div>
                    </div>
                    <div class="summary-meta">
                        <div><span>排版模板：</span><strong>{{ currentTemplateLabel }}</strong></div>
                        <div><span>顶部横幅：</span><strong>{{ formData.show_banner ? '开启' : '关闭' }}</strong></div>
                        <div><span>客服悬浮条：</span><strong>{{ formData.show_service_bar ? '开启' : '关闭' }}</strong></div>
                        <div><span>网格列数：</span><strong>{{ formData.grid_columns }} 列</strong></div>
                    </div>
                </div>
            </div>
        </el-card>

        <div class="fixed-footer-wrap">
            <div class="fixed-footer justify-center">
                <el-button type="primary" :loading="saving" @click="onSave">保存设置</el-button>
                <el-button @click="loadConfig">重置更改</el-button>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Check } from '@element-plus/icons-vue'
import { img } from '@/utils/common'
import { getCategoryConfig, setCategoryConfig } from '@/addon/home_service/api/category'

const route = useRoute()
const pageName = computed(() => (route.meta?.title as string) || '分类页排版设置')

const loading = ref(false)
const saving = ref(false)
const formRef = ref()

const TEMPLATE_DEFAULTS: Record<string, Record<string, any>> = {
    default: {
        template: 'default',
        page_title: '服务分类',
        search_placeholder: '搜索服务项目',
        show_city_selector: false,
        default_city: '',
        show_top_level_bar: false,
        left_nav_style: 'default',
        grid_columns: 3,
        show_banner: false,
        banner_img: '',
        banner_link: '',
        show_service_bar: false,
        service_bar_text: '',
        show_cart_fab: false,
        primary_color: '#FF4D4F'
    },
    wanshifu: {
        template: 'wanshifu',
        page_title: '全部服务',
        search_placeholder: '打孔/开孔',
        show_city_selector: true,
        default_city: '崇川区',
        show_top_level_bar: true,
        left_nav_style: 'green_bar',
        grid_columns: 3,
        show_banner: false,
        banner_img: '',
        banner_link: '',
        show_service_bar: true,
        service_bar_text: '没找到想要的服务？试试联系客服>',
        show_cart_fab: true,
        primary_color: '#00B36B'
    },
    qingxi: {
        template: 'qingxi',
        page_title: '全部商品',
        search_placeholder: '37元找特惠保洁',
        show_city_selector: false,
        default_city: '南通市',
        show_top_level_bar: false,
        left_nav_style: 'blue_bar',
        grid_columns: 3,
        show_banner: true,
        banner_img: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_cat_banner_hot.png',
        banner_link: '/addon/home_service/user/pages/goods/list',
        show_service_bar: false,
        service_bar_text: '',
        show_cart_fab: false,
        primary_color: '#1677FF'
    }
}

const templateOptions = [
    {
        value: 'default',
        label: '原版默认风格',
        desc: '经典左侧一级分类 + 右侧服务卡片列表，适合通用家政站点'
    },
    {
        value: 'wanshifu',
        label: '万师傅风格',
        desc: '顶部搜索 + 横排一级图标胶囊 + 左二级导航 + 右3列实物网格 + 底部客服条'
    },
    {
        value: 'qingxi',
        label: '轻喜到家风格',
        desc: '居中标题 + 语音搜索条 + 左10项分类 + 右侧顶部横幅 + 分组3列实拍网格'
    }
]

const formData = ref<Record<string, any>>({
    ...TEMPLATE_DEFAULTS.default
})

const currentTemplateLabel = computed(() => {
    const found = templateOptions.find((t) => t.value === formData.value.template)
    return found ? found.label : '原版默认风格'
})

const toBool = (v: any, fallback = false): boolean => {
    if (v === true || v === 1 || v === '1' || v === 'true') return true
    if (v === false || v === 0 || v === '0' || v === 'false') return false
    return fallback
}

const selectTemplate = (tpl: string) => {
    const prev = formData.value.template
    formData.value.template = tpl
    if (prev !== tpl) {
        const preset = TEMPLATE_DEFAULTS[tpl] || TEMPLATE_DEFAULTS.default
        formData.value.left_nav_style = preset.left_nav_style
        formData.value.primary_color = preset.primary_color
        formData.value.show_city_selector = preset.show_city_selector
        formData.value.show_top_level_bar = preset.show_top_level_bar
        formData.value.show_cart_fab = preset.show_cart_fab
    }
}

const applyTemplateDefaults = (tpl: string) => {
    const preset = TEMPLATE_DEFAULTS[tpl] || TEMPLATE_DEFAULTS.default
    formData.value = { ...preset }
}

const loadConfig = async () => {
    loading.value = true
    try {
        const res: any = await getCategoryConfig()
        const data = res?.data || {}
        const tpl = ['default', 'wanshifu', 'qingxi'].includes(data.template) ? data.template : 'default'
        const base = TEMPLATE_DEFAULTS[tpl] || TEMPLATE_DEFAULTS.default
        formData.value = {
            ...base,
            ...data,
            template: tpl,
            show_city_selector: toBool(data.show_city_selector, base.show_city_selector),
            show_top_level_bar: toBool(data.show_top_level_bar, base.show_top_level_bar),
            show_banner: toBool(data.show_banner, base.show_banner),
            show_service_bar: toBool(data.show_service_bar, base.show_service_bar),
            show_cart_fab: toBool(data.show_cart_fab, base.show_cart_fab),
            grid_columns: Number(data.grid_columns) || base.grid_columns
        }
    } finally {
        loading.value = false
    }
}

const onSave = async () => {
    saving.value = true
    try {
        const payload = {
            ...formData.value,
            show_city_selector: Boolean(formData.value.show_city_selector),
            show_top_level_bar: Boolean(formData.value.show_top_level_bar),
            show_banner: Boolean(formData.value.show_banner),
            show_service_bar: Boolean(formData.value.show_service_bar),
            show_cart_fab: Boolean(formData.value.show_cart_fab),
            grid_columns: Number(formData.value.grid_columns) || 3
        }
        await setCategoryConfig(payload)
        await loadConfig()
    } finally {
        saving.value = false
    }
}

onMounted(() => {
    loadConfig()
})
</script>

<style lang="scss" scoped>
.category-config-page {
    padding-bottom: 84px;
}

.panel-title {
    font-weight: 600;
    color: #303133;
    border-left: 3px solid var(--el-color-primary);
    padding-left: 10px;
}

.template-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(220px, 280px));
    gap: 20px;
}

.template-card {
    position: relative;
    border: 2px solid #ebeef5;
    border-radius: 10px;
    padding: 14px;
    background: #fafafa;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        border-color: #a0cfff;
        background: #fff;
        transform: translateY(-2px);
    }

    &.is-active {
        border-color: var(--el-color-primary);
        background: #f5faff;
        box-shadow: 0 4px 14px rgba(64, 158, 255, 0.14);
    }

    &__badge {
        position: absolute;
        top: 10px;
        right: 10px;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        background: var(--el-color-primary);
        color: #fff;
        font-size: 11px;
        padding: 2px 8px;
        border-radius: 999px;
    }

    &__info {
        margin-top: 12px;
    }

    &__title {
        font-size: 14px;
        font-weight: 600;
        color: #303133;
    }

    &__desc {
        margin-top: 4px;
        font-size: 12px;
        line-height: 1.5;
        color: #909399;
    }
}

.phone-wireframe {
    width: 100%;
    height: 230px;
    border-radius: 12px;
    background: #fff;
    border: 1px solid #e4e7ed;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    font-size: 10px;
    color: #606266;
}

.wf-statusbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 3px 8px;
    font-size: 9px;
    color: #909399;
    background: #f8f9fb;
}

.wf-pill {
    width: 24px;
    height: 6px;
    border-radius: 4px;
    background: #dcdfe6;
}

.wf-header--center {
    text-align: center;
    font-weight: 600;
    font-size: 11px;
    color: #303133;
    padding: 3px 0;
}

.wf-search {
    margin: 4px 8px;
    padding: 3px 8px;
    border-radius: 999px;
    background: #f2f3f5;
    color: #909399;
    font-size: 9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.wf-search--wsf {
    background: #f5f7f9;
    justify-content: flex-start;
    gap: 6px;
    .wf-city {
        color: #303133;
        font-weight: 600;
    }
}

.wf-top-cats {
    display: flex;
    justify-content: space-around;
    padding: 4px 6px;
    border-bottom: 1px solid #f2f3f5;
}

.wf-top-cat {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    font-size: 8px;
    .wf-circle {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #eef0f4;
    }
    &.is-on-wsf {
        color: #00b36b;
        font-weight: 600;
        .wf-circle {
            border: 1.5px solid #00b36b;
            background: #e6f8f1;
        }
    }
}

.wf-body--split {
    flex: 1;
    display: flex;
    overflow: hidden;
}

.wf-left {
    width: 30%;
    background: #f5f6f8;
    padding: 4px 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.wf-left-item {
    padding: 4px 4px;
    text-align: center;
    font-size: 9px;
    color: #606266;
    &.is-on-default {
        background: #fff;
        color: var(--el-color-primary);
        font-weight: 600;
        border-left: 2px solid var(--el-color-primary);
    }
    &.is-on-wsf {
        background: #fff;
        color: #00b36b;
        font-weight: 600;
        border-left: 2px solid #00b36b;
    }
    &.is-on-qx {
        background: #fff;
        color: #1677ff;
        font-weight: 600;
        border-left: 2px solid #1677ff;
    }
}

.wf-right {
    flex: 1;
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    overflow: hidden;
}

.wf-card-row {
    display: flex;
    gap: 6px;
    align-items: center;
    background: #f8f9fb;
    border-radius: 4px;
    padding: 4px;
    .wf-thumb {
        width: 24px;
        height: 24px;
        border-radius: 4px;
        background: #dcdfe6;
        flex-shrink: 0;
    }
    .wf-lines {
        flex: 1;
    }
    .wf-line {
        height: 5px;
        border-radius: 2px;
        background: #e4e7ed;
        margin-bottom: 3px;
        &--lg { width: 85%; }
        &--sm { width: 55%; }
    }
    .wf-price {
        font-size: 8px;
        color: #f56c6c;
        font-weight: 600;
    }
}

.wf-banner-qx {
    height: 26px;
    border-radius: 5px;
    background: linear-gradient(90deg, #16a394, #38c9b8);
    color: #fff;
    font-size: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
}

.wf-sec-title {
    text-align: center;
    font-size: 8px;
    color: #909399;
}

.wf-grid3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 5px;
}

.wf-grid3-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
}

.wf-grid3-img {
    width: 26px;
    height: 26px;
    border-radius: 6px;
    background: #eef2f6;
    &--qx {
        background: #e8f5f3;
    }
}

.wf-grid3-txt {
    width: 22px;
    height: 4px;
    border-radius: 2px;
    background: #dcdfe6;
}

.wf-float-bar {
    margin: 2px 6px 4px;
    padding: 3px 6px;
    border-radius: 999px;
    background: #303133;
    color: #fff;
    font-size: 8px;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.wf-tabbar {
    height: 20px;
    border-top: 1px solid #f0f2f5;
    display: flex;
    justify-content: space-around;
    align-items: center;
    font-size: 8px;
    color: #909399;
    .is-cur {
        color: var(--el-color-primary);
        font-weight: 600;
    }
}

.config-layout {
    display: flex;
    gap: 28px;
    align-items: flex-start;
    flex-wrap: wrap;
}

.config-form-wrap {
    flex: 1;
    min-width: 480px;
    background: #fff;
    border: 1px solid #ebeef5;
    border-radius: 8px;
    padding: 18px 20px;
}

.form-tip {
    font-size: 12px;
    color: #909399;
    line-height: 1.5;
    margin-top: 4px;
    width: 100%;
}

.config-summary-card {
    width: 280px;
    border: 1px solid #ebeef5;
    border-radius: 8px;
    padding: 16px;
    background: #fafbfc;

    .summary-title {
        font-size: 14px;
        font-weight: 600;
        color: #303133;
        margin-bottom: 12px;
    }
}

.summary-phone {
    background: #fff;
    border: 1px solid #e4e7ed;
    border-radius: 12px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;

    .sp-top {
        text-align: center;
        font-weight: 600;
        font-size: 13px;
        color: #303133;
    }
    .sp-search {
        background: #f2f3f5;
        border-radius: 999px;
        padding: 5px 10px;
        font-size: 11px;
        color: #909399;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        display: flex;
        gap: 6px;
        .sp-city {
            color: #303133;
            font-weight: 600;
        }
    }
    .sp-top-bar {
        display: flex;
        justify-content: space-between;
        gap: 4px;
        .sp-chip {
            flex: 1;
            text-align: center;
            font-size: 10px;
            padding: 3px 0;
            border-radius: 999px;
            background: #f2f4f7;
            color: #606266;
        }
    }
    .sp-banner {
        height: 54px;
        border-radius: 6px;
        background: #eef5f4;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 11px;
        color: #909399;
        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }
    .sp-body {
        display: flex;
        gap: 8px;
        min-height: 100px;
    }
    .sp-nav {
        width: 72px;
        background: #f5f6f8;
        border-radius: 6px;
        padding: 4px 0;
        font-size: 11px;
        .sp-nav-item {
            padding: 6px 4px;
            text-align: center;
            color: #606266;
        }
        &.nav-default .is-active {
            background: #fff;
            color: var(--el-color-primary);
            font-weight: 600;
        }
        &.nav-green_bar .is-active {
            background: #fff;
            color: #00b36b;
            border-left: 3px solid #00b36b;
            font-weight: 600;
        }
        &.nav-blue_bar .is-active {
            background: #fff;
            color: #1677ff;
            border-left: 3px solid #1677ff;
            font-weight: 600;
        }
    }
    .sp-grid {
        flex: 1;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        align-content: start;
        .sp-cell {
            height: 36px;
            border-radius: 6px;
            background: #f2f4f7;
        }
    }
    .sp-service-bar {
        background: #303133;
        color: #fff;
        font-size: 10px;
        border-radius: 999px;
        padding: 5px 10px;
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
}

.summary-meta {
    margin-top: 12px;
    font-size: 12px;
    color: #606266;
    display: flex;
    flex-direction: column;
    gap: 6px;
    strong {
        color: #303133;
    }
}

.fixed-footer-wrap {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: #fff;
    padding: 14px 20px;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.06);
    z-index: 20;
}

.fixed-footer {
    display: flex;
    gap: 12px;
}
</style>
