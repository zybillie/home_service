<template>
    <!-- 内容 -->
    <div class="content-wrap" v-show="diyStore.editTab == 'content'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">基础风格设置</h3>
            <el-form label-width="90px" class="px-[10px]">
                <el-form-item label="风格样式">
                    <el-radio-group v-model="diyStore.editComponent.style">
                        <el-radio label="style-1">默认风格</el-radio>
                        <el-radio label="wanshifu">万师傅 1:1</el-radio>
                        <el-radio label="qingxi">轻喜到家 1:1</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="!isWanshifu && !isQingxi" :label="t('bgUrl')">
                    <upload-image v-model="diyStore.editComponent.bgUrl" :limit="1" />
                </el-form-item>
                <template v-else>
                    <el-form-item label="默认头像">
                        <upload-image v-model="diyStore.editComponent.avatarUrl" :limit="1" />
                    </el-form-item>
                    <el-form-item label="登录按钮字">
                        <el-input v-model.trim="diyStore.editComponent.loginBtnText" :placeholder="isQingxi ? '点击登录·注册' : '立即登录'" clearable maxlength="16" />
                    </el-form-item>
                    <el-form-item v-if="isQingxi" label="未登录副标">
                        <el-input v-model.trim="diyStore.editComponent.loginSubTag" placeholder="登录享会员权益" clearable maxlength="20" />
                    </el-form-item>
                </template>
            </el-form>
        </div>

        <!-- 轻喜右上快捷入口 -->
        <div class="edit-attr-item-wrap" v-if="isQingxi">
            <div class="flex items-center justify-between mb-[10px]">
                <h3>右上快捷入口（地址 / 管家 / 设置）</h3>
                <el-button type="primary" link @click="addQuickAction">+ 添加</el-button>
            </div>
            <div
                v-for="(qa, idx) in diyStore.editComponent.quickActions"
                :key="idx"
                class="p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
            >
                <div class="flex items-center justify-between mb-[6px]">
                    <span class="text-[13px] font-medium">入口 {{ idx + 1 }}</span>
                    <el-button type="danger" link size="small" @click="diyStore.editComponent.quickActions.splice(idx, 1)">删除</el-button>
                </div>
                <el-form label-width="72px">
                    <el-form-item label="标题">
                        <el-input v-model.trim="qa.title" clearable maxlength="6" />
                    </el-form-item>
                    <el-form-item label="图标字符">
                        <el-input v-model.trim="qa.icon" clearable maxlength="4" />
                    </el-form-item>
                    <el-form-item label="跳转链接">
                        <diy-link v-model="qa.link" />
                    </el-form-item>
                </el-form>
            </div>
        </div>

        <!-- 会员卡（万师傅灯火大会员 / 轻喜 Plus 会员条） -->
        <div class="edit-attr-item-wrap" v-if="isWanshifu || isQingxi">
            <h3 class="mb-[10px]">{{ isQingxi ? 'Plus 会员横条' : '灯火大会员卡' }}</h3>
            <el-form label-width="90px" class="px-[10px]">
                <el-form-item label="显示会员卡">
                    <el-switch v-model="diyStore.editComponent.vipCard.show" />
                </el-form-item>
                <template v-if="diyStore.editComponent.vipCard.show !== false">
                    <el-form-item label="主标题">
                        <el-input v-model.trim="diyStore.editComponent.vipCard.title" clearable maxlength="16" />
                    </el-form-item>
                    <el-form-item label="副标题">
                        <el-input v-model.trim="diyStore.editComponent.vipCard.subTitle" clearable maxlength="24" />
                    </el-form-item>
                    <el-form-item label="按钮文案">
                        <el-input v-model.trim="diyStore.editComponent.vipCard.btnText" clearable maxlength="10" />
                    </el-form-item>
                    <el-form-item v-if="isWanshifu" label="右侧徽章图">
                        <upload-image v-model="diyStore.editComponent.vipCard.badgeImageUrl" :limit="1" />
                    </el-form-item>
                    <el-form-item label="跳转链接">
                        <diy-link v-model="diyStore.editComponent.vipCard.link" />
                    </el-form-item>
                </template>
            </el-form>

            <!-- 万师傅 4 项权益 -->
            <template v-if="isWanshifu && diyStore.editComponent.vipCard.show !== false">
                <div class="flex items-center justify-between mt-[10px] mb-[8px] px-[10px]">
                    <span class="text-[13px] font-medium text-[#303133]">会员权益项</span>
                    <el-button type="primary" link @click="addVipBenefit">+ 添加权益</el-button>
                </div>
                <div
                    v-for="(b, bIdx) in diyStore.editComponent.vipCard.benefits"
                    :key="bIdx"
                    class="p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
                >
                    <div class="flex items-center justify-between mb-[6px]">
                        <span class="text-[13px] font-medium">权益 {{ bIdx + 1 }}</span>
                        <el-button type="danger" link size="small" @click="diyStore.editComponent.vipCard.benefits.splice(bIdx, 1)">删除</el-button>
                    </div>
                    <el-form label-width="72px">
                        <el-form-item label="名称">
                            <el-input v-model.trim="b.title" clearable maxlength="8" />
                        </el-form-item>
                        <el-form-item label="图标字符">
                            <el-input v-model.trim="b.icon" clearable maxlength="4" />
                        </el-form-item>
                        <el-form-item label="跳转链接">
                            <diy-link v-model="b.link" />
                        </el-form-item>
                    </el-form>
                </div>
            </template>
        </div>

        <!-- 资产卡（万师傅 3 列 / 轻喜 5 列） -->
        <div class="edit-attr-item-wrap" v-if="isWanshifu || isQingxi">
            <div class="flex items-center justify-between mb-[10px]">
                <h3>{{ isQingxi ? '5 列资产数字卡' : '3 列资产卡' }}</h3>
                <el-button type="primary" link @click="addAssetItem">+ 添加资产项</el-button>
            </div>
            <div
                v-for="(asset, aIdx) in diyStore.editComponent.assetItems"
                :key="aIdx"
                class="p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
            >
                <div class="flex items-center justify-between mb-[6px]">
                    <span class="text-[13px] font-medium">资产项 {{ aIdx + 1 }}</span>
                    <el-button type="danger" link size="small" @click="diyStore.editComponent.assetItems.splice(aIdx, 1)">删除</el-button>
                </div>
                <el-form label-width="76px">
                    <el-form-item label="名称">
                        <el-input v-model.trim="asset.title" clearable maxlength="8" />
                    </el-form-item>
                    <template v-if="isWanshifu">
                        <el-form-item label="图标字符">
                            <el-input v-model.trim="asset.icon" clearable maxlength="4" />
                        </el-form-item>
                        <el-form-item label="图标配色">
                            <div class="flex items-center gap-[10px]">
                                <span class="text-[12px] text-[#909399]">底色</span>
                                <el-color-picker v-model="asset.iconBg" />
                                <span class="text-[12px] text-[#909399]">字色</span>
                                <el-color-picker v-model="asset.iconColor" />
                            </div>
                        </el-form-item>
                    </template>
                    <template v-else>
                        <el-form-item label="数据来源">
                            <el-select v-model="asset.valueKey" class="w-full">
                                <el-option label="余额 (balance)" value="balance" />
                                <el-option label="自由金 (freeMoney)" value="freeMoney" />
                                <el-option label="优惠券数 (coupon)" value="coupon" />
                                <el-option label="积分/喜币 (point)" value="point" />
                                <el-option label="自定义文本 (custom)" value="custom" />
                            </el-select>
                        </el-form-item>
                        <el-form-item label="展示文本">
                            <el-input v-model.trim="asset.valueText" placeholder="如：0.00 / 单单折扣" clearable maxlength="12" />
                        </el-form-item>
                        <el-form-item label="顶部角标">
                            <el-input v-model.trim="asset.badge" placeholder="如：至低6折（选填）" clearable maxlength="8" />
                        </el-form-item>
                    </template>
                    <el-form-item label="跳转链接">
                        <diy-link v-model="asset.link" />
                    </el-form-item>
                </el-form>
            </div>
        </div>
    </div>

    <!-- 样式 -->
    <div class="style-wrap" v-show="diyStore.editTab == 'style'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">{{ t('memberStyle') }}</h3>
            <el-form label-width="80px" class="px-[10px]">
                <el-form-item :label="t('textColor')">
                    <el-color-picker v-model="diyStore.editComponent.textColor" />
                </el-form-item>
            </el-form>
        </div>

        <!-- 组件样式 -->
        <slot name="style"></slot>
    </div>
</template>

<script lang="ts" setup>
import { computed, watch } from 'vue'
import { t } from '@/lang'
import useDiyStore from '@/stores/modules/diy'

const diyStore = useDiyStore()
diyStore.editComponent.ignore = ['componentBgUrl']

const isWanshifu = computed(() => diyStore.editComponent.style === 'wanshifu')
const isQingxi = computed(() => diyStore.editComponent.style === 'qingxi')

const ensureDefaults = () => {
    const c = diyStore.editComponent
    if (isWanshifu.value) {
        if (!c.vipCard || typeof c.vipCard !== 'object') {
            c.vipCard = {
                show: true,
                title: '开通灯火大会员',
                subTitle: '可享4项权益',
                btnText: '开通点亮',
                badgeImageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_mem_vip_badge.png',
                link: { name: '', url: '/addon/home_service/user/pages/card/list' },
                benefits: [
                    { title: '月月领券', icon: '¥', link: { name: '', url: '/addon/home_service/user/pages/coupon/coupon' } },
                    { title: '免空跑费', icon: '🚪', link: { name: '', url: '/addon/home_service/user/pages/card/list' } },
                    { title: '星级管家', icon: '★', link: { name: '', url: '/addon/home_service/user/pages/member/help/help' } },
                    { title: '订单加速', icon: '🚀', link: { name: '', url: '/addon/home_service/user/pages/order/list' } }
                ]
            }
        } else if (!Array.isArray(c.vipCard.benefits)) {
            c.vipCard.benefits = []
        }
        if (!Array.isArray(c.assetItems) || !c.assetItems.length) {
            c.assetItems = [
                { title: '优惠券', icon: '¥', iconBg: '#FF5B37', iconColor: '#FFFFFF', link: { name: '', url: '/addon/home_service/user/pages/coupon/member_coupon' } },
                { title: '服务卡', icon: '▣', iconBg: '#27A6FF', iconColor: '#FFFFFF', link: { name: '', url: '/addon/home_service/user/pages/card/my_card' } },
                { title: '钱包', icon: '▤', iconBg: '#FF9A1F', iconColor: '#FFFFFF', link: { name: '', url: '/app/pages/member/balance' } }
            ]
        }
    } else if (isQingxi.value) {
        if (!c.vipCard || typeof c.vipCard !== 'object') {
            c.vipCard = {
                show: true,
                title: '开通Plus会员',
                subTitle: '平均年省3990元回本',
                btnText: '去开通',
                link: { name: '', url: '/addon/home_service/user/pages/card/list' }
            }
        }
        if (!Array.isArray(c.quickActions) || !c.quickActions.length) {
            c.quickActions = [
                { title: '地址', icon: '📍', link: { name: '', url: '/addon/home_service/user/pages/address/index' } },
                { title: '管家', icon: '👤', link: { name: '', url: '/addon/home_service/user/pages/member/help/help' } },
                { title: '设置', icon: '⚙', link: { name: '', url: '/app/pages/setting/index' } }
            ]
        }
        if (!Array.isArray(c.assetItems) || !c.assetItems.length) {
            c.assetItems = [
                { valueKey: 'balance', valueText: '0.00', title: '余额', badge: '', link: { name: '', url: '/app/pages/member/balance' } },
                { valueKey: 'freeMoney', valueText: '0.00', title: '自由金', badge: '', link: { name: '', url: '/app/pages/member/balance' } },
                { valueKey: 'coupon', valueText: '0', title: '优惠券', badge: '', link: { name: '', url: '/addon/home_service/user/pages/coupon/member_coupon' } },
                { valueKey: 'point', valueText: '0', title: '喜币兑礼', badge: '', link: { name: '', url: '/addon/home_service/user/pages/coupon/coupon' } },
                { valueKey: 'custom', valueText: '单单折扣', title: 'M套餐', badge: '至低6折', link: { name: '', url: '/addon/home_service/user/pages/card/list' } }
            ]
        }
    }
}

ensureDefaults()
watch(() => diyStore.editComponent.style, ensureDefaults)

const addQuickAction = () => {
    diyStore.editComponent.quickActions.push({ title: '新入口', icon: '★', link: { name: '' } })
}

const addVipBenefit = () => {
    diyStore.editComponent.vipCard.benefits.push({ title: '新增权益', icon: '★', link: { name: '' } })
}

const addAssetItem = () => {
    if (isWanshifu.value) {
        diyStore.editComponent.assetItems.push({ title: '新资产', icon: '¥', iconBg: '#FF5B37', iconColor: '#FFFFFF', link: { name: '' } })
    } else {
        diyStore.editComponent.assetItems.push({ valueKey: 'custom', valueText: '0', title: '新资产', badge: '', link: { name: '' } })
    }
}

defineExpose({})
</script>

<style lang="scss" scoped></style>