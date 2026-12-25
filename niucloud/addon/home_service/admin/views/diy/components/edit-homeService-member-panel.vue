<template>
    <!-- 内容 -->
    <div class="content-wrap" v-show="diyStore.editTab == 'content'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">个人中心主体风格</h3>
            <el-form label-width="90px" class="px-[10px]">
                <el-form-item label="风格模板">
                    <el-radio-group v-model="diyStore.editComponent.style">
                        <el-radio label="wanshifu">万师傅 1:1</el-radio>
                        <el-radio label="qingxi">轻喜到家 1:1</el-radio>
                        <el-radio label="style-1">通用权益面板</el-radio>
                    </el-radio-group>
                </el-form-item>
                <template v-if="!isWanshifu && !isQingxi">
                    <el-form-item label="面板标题">
                        <el-input v-model.trim="diyStore.editComponent.panelTitle" placeholder="请输入面板标题" clearable maxlength="16" />
                    </el-form-item>
                    <el-form-item label="面板副标题">
                        <el-input v-model.trim="diyStore.editComponent.panelSubtitle" placeholder="请输入副标题" clearable maxlength="24" />
                    </el-form-item>
                    <el-form-item label="头卡背景图">
                        <upload-image v-model="diyStore.editComponent.bgImageUrl" :limit="1" />
                    </el-form-item>
                </template>
            </el-form>
        </div>

        <!-- 万师傅 1:1：2列特色入口卡 + 分组列表卡 -->
        <template v-if="isWanshifu">
            <div class="edit-attr-item-wrap">
                <div class="flex items-center justify-between mb-[10px]">
                    <h3>2 列特色入口卡（居家好物 / 家庭工具箱）</h3>
                    <el-button type="primary" link @click="addFeatureCard">+ 添加</el-button>
                </div>
                <div
                    v-for="(card, idx) in diyStore.editComponent.featureCards"
                    :key="idx"
                    class="p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
                >
                    <div class="flex items-center justify-between mb-[6px]">
                        <span class="text-[13px] font-medium">特色卡 {{ idx + 1 }}</span>
                        <el-button type="danger" link size="small" @click="diyStore.editComponent.featureCards.splice(idx, 1)">删除</el-button>
                    </div>
                    <el-form label-width="76px">
                        <el-form-item label="主标题">
                            <el-input v-model.trim="card.title" clearable maxlength="12" />
                        </el-form-item>
                        <el-form-item label="副标题">
                            <el-input v-model.trim="card.subTitle" clearable maxlength="16" />
                        </el-form-item>
                        <el-form-item label="右侧图标">
                            <el-input v-model.trim="card.icon" clearable maxlength="4" />
                        </el-form-item>
                        <el-form-item label="卡片底色">
                            <el-color-picker v-model="card.bgColor" />
                        </el-form-item>
                        <el-form-item label="跳转链接">
                            <diy-link v-model="card.link" />
                        </el-form-item>
                    </el-form>
                </div>
            </div>

            <div class="edit-attr-item-wrap">
                <div class="flex items-center justify-between mb-[10px]">
                    <h3>分组功能列表卡（入驻 / 管家 / 工具 / 师傅店铺）</h3>
                    <el-button type="primary" link @click="addMenuGroup">+ 添加分组</el-button>
                </div>
                <div
                    v-for="(group, gIdx) in diyStore.editComponent.menuGroups"
                    :key="gIdx"
                    class="p-[10px] mb-[12px] border border-solid border-[#dcdfe6] rounded-[6px]"
                >
                    <div class="flex items-center justify-between mb-[8px]">
                        <span class="text-[13px] font-semibold text-[#303133]">第 {{ gIdx + 1 }} 组（{{ group.items?.length || 0 }} 项）</span>
                        <div>
                            <el-button type="primary" link size="small" @click="addMenuItem(gIdx)">+ 添加行</el-button>
                            <el-button type="danger" link size="small" @click="diyStore.editComponent.menuGroups.splice(gIdx, 1)">删组</el-button>
                        </div>
                    </div>
                    <div
                        v-for="(item, iIdx) in group.items"
                        :key="iIdx"
                        class="p-[8px] mb-[8px] border border-solid border-[#ebeef5] rounded-[4px] bg-[#fafafa]"
                    >
                        <div class="flex items-center justify-between mb-[6px]">
                            <span class="text-[12px] text-[#606266]">条目 {{ iIdx + 1 }}</span>
                            <el-button type="danger" link size="small" @click="group.items.splice(iIdx, 1)">删除</el-button>
                        </div>
                        <el-form label-width="76px" size="small">
                            <el-form-item label="标题">
                                <el-input v-model.trim="item.title" clearable maxlength="14" />
                            </el-form-item>
                            <el-form-item label="右侧副文">
                                <el-input v-model.trim="item.rightText" clearable maxlength="24" />
                            </el-form-item>
                            <el-form-item label="图标/红点">
                                <div class="flex items-center gap-[10px]">
                                    <el-input v-model.trim="item.icon" style="width: 64px" maxlength="4" />
                                    <el-color-picker v-model="item.iconColor" />
                                    <el-checkbox v-model="item.showDot">红点</el-checkbox>
                                </div>
                            </el-form-item>
                            <el-form-item label="跳转链接">
                                <diy-link v-model="item.link" />
                            </el-form-item>
                        </el-form>
                    </div>
                </div>
            </div>
        </template>

        <!-- 轻喜到家 1:1：4列订单 + 4列营销卡 + 随心购横幅 + 2x5工具网 + 推荐商品 -->
        <template v-else-if="isQingxi">
            <div class="edit-attr-item-wrap">
                <div class="flex items-center justify-between mb-[10px]">
                    <h3>4 列彩色订单入口</h3>
                    <el-button type="primary" link @click="addOrderEntry">+ 添加</el-button>
                </div>
                <div
                    v-for="(entry, idx) in diyStore.editComponent.orderEntries"
                    :key="idx"
                    class="p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
                >
                    <div class="flex items-center justify-between mb-[6px]">
                        <span class="text-[13px] font-medium">订单入口 {{ idx + 1 }}</span>
                        <el-button type="danger" link size="small" @click="diyStore.editComponent.orderEntries.splice(idx, 1)">删除</el-button>
                    </div>
                    <el-form label-width="76px">
                        <el-form-item label="标题">
                            <el-input v-model.trim="entry.title" clearable maxlength="8" />
                        </el-form-item>
                        <el-form-item label="图标/底色">
                            <div class="flex items-center gap-[10px]">
                                <el-input v-model.trim="entry.icon" style="width: 72px" maxlength="4" />
                                <el-color-picker v-model="entry.bgColor" />
                            </div>
                        </el-form-item>
                        <el-form-item label="跳转链接">
                            <diy-link v-model="entry.link" />
                        </el-form-item>
                    </el-form>
                </div>
            </div>

            <div class="edit-attr-item-wrap">
                <div class="flex items-center justify-between mb-[10px]">
                    <h3>4 列营销小卡（喜币 / 拼团 / 秒杀 / 邀好友）</h3>
                    <el-button type="primary" link @click="addPromoCard">+ 添加</el-button>
                </div>
                <div
                    v-for="(card, idx) in diyStore.editComponent.promoCards"
                    :key="idx"
                    class="p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
                >
                    <div class="flex items-center justify-between mb-[6px]">
                        <span class="text-[13px] font-medium">营销卡 {{ idx + 1 }}</span>
                        <el-button type="danger" link size="small" @click="diyStore.editComponent.promoCards.splice(idx, 1)">删除</el-button>
                    </div>
                    <el-form label-width="76px">
                        <el-form-item label="实拍图片">
                            <upload-image v-model="card.imageUrl" :limit="1" />
                        </el-form-item>
                        <el-form-item label="主标题">
                            <el-input v-model.trim="card.title" clearable maxlength="10" />
                        </el-form-item>
                        <el-form-item label="副标题">
                            <el-input v-model.trim="card.subTitle" clearable maxlength="12" />
                        </el-form-item>
                        <el-form-item label="图上角标">
                            <el-input v-model.trim="card.badge" placeholder="如：32元/h起（选填）" clearable maxlength="10" />
                        </el-form-item>
                        <el-form-item label="卡片底色">
                            <el-color-picker v-model="card.bgColor" />
                        </el-form-item>
                        <el-form-item label="跳转链接">
                            <diy-link v-model="card.link" />
                        </el-form-item>
                    </el-form>
                </div>
            </div>

            <div class="edit-attr-item-wrap">
                <h3 class="mb-[10px]">通栏随心购横幅</h3>
                <el-form label-width="85px" class="px-[10px]">
                    <el-form-item label="显示横幅">
                        <el-switch v-model="diyStore.editComponent.banner.show" />
                    </el-form-item>
                    <template v-if="diyStore.editComponent.banner.show !== false">
                        <el-form-item label="横幅图片">
                            <upload-image v-model="diyStore.editComponent.banner.imageUrl" :limit="1" />
                        </el-form-item>
                        <el-form-item label="跳转链接">
                            <diy-link v-model="diyStore.editComponent.banner.link" />
                        </el-form-item>
                    </template>
                </el-form>
            </div>

            <div class="edit-attr-item-wrap">
                <div class="flex items-center justify-between mb-[10px]">
                    <h3>2×5 线性工具网格</h3>
                    <el-button type="primary" link @click="addToolItem">+ 添加工具</el-button>
                </div>
                <div
                    v-for="(tool, idx) in diyStore.editComponent.toolGrid"
                    :key="idx"
                    class="p-[10px] mb-[10px] border border-solid border-[#ebeef5] rounded-[6px]"
                >
                    <div class="flex items-center justify-between mb-[6px]">
                        <span class="text-[13px] font-medium">工具 {{ idx + 1 }}</span>
                        <el-button type="danger" link size="small" @click="diyStore.editComponent.toolGrid.splice(idx, 1)">删除</el-button>
                    </div>
                    <el-form label-width="76px">
                        <el-form-item label="名称">
                            <el-input v-model.trim="tool.title" clearable maxlength="8" />
                        </el-form-item>
                        <el-form-item label="图标字符">
                            <el-input v-model.trim="tool.icon" clearable maxlength="4" />
                        </el-form-item>
                        <el-form-item label="跳转链接">
                            <diy-link v-model="tool.link" />
                        </el-form-item>
                    </el-form>
                </div>
            </div>

            <div class="edit-attr-item-wrap">
                <h3 class="mb-[10px]">底部推荐商品流</h3>
                <el-form label-width="110px" class="px-[10px]">
                    <el-form-item label="显示双列推荐商品">
                        <el-switch v-model="diyStore.editComponent.showRecommendGoods" />
                    </el-form-item>
                </el-form>
            </div>
        </template>

        <!-- 通用权益面板 -->
        <div class="edit-attr-item-wrap" v-else>
            <div class="flex items-center justify-between mb-[10px]">
                <h3>权益与工具入口</h3>
                <el-button type="primary" link @click="addBenefit">+ 添加入口</el-button>
            </div>
            <div
                v-for="(item, index) in diyStore.editComponent.benefits"
                :key="item.id || index"
                class="p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]"
            >
                <div class="flex items-center justify-between mb-[8px]">
                    <span class="text-[13px] font-medium text-[#303133]">入口 {{ index + 1 }}</span>
                    <el-button type="danger" link size="small" @click="removeBenefit(index)">删除</el-button>
                </div>
                <el-form label-width="76px">
                    <el-form-item label="入口图标">
                        <upload-image v-model="item.iconUrl" :limit="1" />
                    </el-form-item>
                    <el-form-item label="入口标题">
                        <el-input v-model.trim="item.title" placeholder="请输入标题" clearable maxlength="10" />
                    </el-form-item>
                    <el-form-item label="入口描述">
                        <el-input v-model.trim="item.desc" placeholder="请输入简短描述" clearable maxlength="16" />
                    </el-form-item>
                    <el-form-item label="跳转链接">
                        <diy-link v-model="item.link" />
                    </el-form-item>
                </el-form>
            </div>
        </div>
    </div>

    <!-- 样式 -->
    <div class="style-wrap" v-show="diyStore.editTab == 'style'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">配色设置</h3>
            <el-form label-width="85px" class="px-[10px]">
                <el-form-item label="强调主色">
                    <el-color-picker v-model="diyStore.editComponent.accentColor" />
                </el-form-item>
            </el-form>
        </div>
        <slot name="style"></slot>
    </div>
</template>

<script lang="ts" setup>
import { computed, watch } from 'vue'
import useDiyStore from '@/stores/modules/diy'

const diyStore = useDiyStore()
diyStore.editComponent.ignore = ['componentBgUrl']

const isWanshifu = computed(() => diyStore.editComponent.style === 'wanshifu')
const isQingxi = computed(() => diyStore.editComponent.style === 'qingxi')

const ensureDefaults = () => {
    const c = diyStore.editComponent
    if (!Array.isArray(c.benefits)) c.benefits = []
    if (isWanshifu.value) {
        if (!Array.isArray(c.featureCards) || !c.featureCards.length) {
            c.featureCards = [
                { title: '居家好物', subTitle: '天天低价', bgColor: '#FFF9ED', icon: '🛍', link: { name: '', url: '/addon/home_service/user/pages/goods/category' } },
                { title: '家庭工具箱', subTitle: '测网速/算房贷', bgColor: '#EFFBF3', icon: '🧰', link: { name: '', url: '/addon/home_service/user/pages/member/help/help' } }
            ]
        }
        if (!Array.isArray(c.menuGroups) || !c.menuGroups.length) {
            c.menuGroups = [
                {
                    items: [
                        { icon: '🔧', iconColor: '#00B87C', title: '我是师傅', rightText: '查看如何入驻', showDot: false, link: { name: '', url: '/addon/home_service/user/pages/settle/technician' } },
                        { icon: '🏪', iconColor: '#333333', title: '我是商家', rightText: '查看商家专属版本', showDot: false, link: { name: '', url: '/addon/home_service/user/pages/settle/store' } },
                        { icon: '💰', iconColor: '#2B7BFF', title: '0门槛搞副业', rightText: '领取第二份收入', showDot: true, link: { name: '', url: '/addon/home_service/user/pages/settle/technician' } },
                        { icon: '👤', iconColor: '#00C27F', title: '找能人办事', rightText: '家教遛狗学AI，啥事都能办', showDot: true, link: { name: '', url: '/addon/home_service/user/pages/goods/category' } }
                    ]
                },
                {
                    items: [
                        { icon: '🧑‍💼', iconColor: '#333333', title: '添加专属管家', rightText: '', showDot: false, link: { name: '', url: '/addon/home_service/user/pages/member/help/help' } },
                        { icon: '🎁', iconColor: '#333333', title: '进群有礼', rightText: '', showDot: false, link: { name: '', url: '/addon/home_service/user/pages/coupon/coupon' } }
                    ]
                },
                {
                    items: [
                        { icon: '📍', iconColor: '#00B87C', title: '我的地址', rightText: '', showDot: false, link: { name: '', url: '/addon/home_service/user/pages/address/index' } },
                        { icon: '🧾', iconColor: '#333333', title: '开票与凭证', rightText: '', showDot: false, link: { name: '', url: '/addon/home_service/user/pages/member/invoice/list' } },
                        { icon: '📝', iconColor: '#00B87C', title: '意见反馈', rightText: '', showDot: false, link: { name: '', url: '/addon/home_service/user/pages/member/feedback/feedback' } },
                        { icon: '🛡', iconColor: '#333333', title: '安全中心', rightText: '', showDot: false, link: { name: '', url: '/addon/home_service/user/pages/member/help/help' } },
                        { icon: '🎧', iconColor: '#333333', title: '联系客服', rightText: '', showDot: false, link: { name: '', url: '/addon/home_service/user/pages/member/help/help' } },
                        { icon: '⚙', iconColor: '#333333', title: '设置', rightText: '', showDot: false, link: { name: '', url: '/app/pages/setting/index' } }
                    ]
                },
                {
                    items: [
                        { icon: '☆', iconColor: '#333333', title: '师傅店铺', rightText: '收藏/服务过', showDot: false, link: { name: '', url: '/addon/home_service/user/pages/member/collect/goods' } }
                    ]
                }
            ]
        }
    } else if (isQingxi.value) {
        if (!Array.isArray(c.orderEntries) || !c.orderEntries.length) {
            c.orderEntries = [
                { title: '服务订单', bgColor: '#4A8DFF', icon: '📋', link: { name: '', url: '/addon/home_service/user/pages/order/list' } },
                { title: '保姆母婴', bgColor: '#F65D73', icon: '🍼', link: { name: '', url: '/addon/home_service/user/pages/order/list' } },
                { title: '实物订单', bgColor: '#1AC69D', icon: '🛍', link: { name: '', url: '/addon/home_service/user/pages/order/list' } },
                { title: '礼品记录', bgColor: '#FFA12B', icon: '🎁', link: { name: '', url: '/addon/home_service/user/pages/coupon/member_coupon' } }
            ]
        }
        if (!Array.isArray(c.promoCards) || !c.promoCards.length) {
            c.promoCards = [
                { title: '喜币商城', subTitle: '0元兑好礼', badge: '', bgColor: '#FFF6F5', imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_mall.png', link: { name: '', url: '/addon/home_service/user/pages/coupon/coupon' } },
                { title: '2人拼团', subTitle: '再送保洁2h', badge: '32元/h起', bgColor: '#FFF9EE', imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_group.png', link: { name: '', url: '/addon/home_service/user/pages/goods/category' } },
                { title: '闪购秒杀', subTitle: '阿姨极速上门', badge: '26元抢', bgColor: '#FFF5F2', imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_flash.png', link: { name: '', url: '/addon/home_service/user/pages/goods/category' } },
                { title: '邀好友下单', subTitle: '享超多福利', badge: '', bgColor: '#FFF6F4', imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_invite.png', link: { name: '', url: '/addon/home_service/user/pages/coupon/coupon' } }
            ]
        }
        if (!c.banner || typeof c.banner !== 'object') {
            c.banner = {
                show: true,
                imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_banner_combo.png',
                link: { name: '', url: '/addon/home_service/user/pages/goods/category' }
            }
        }
        if (!Array.isArray(c.toolGrid) || !c.toolGrid.length) {
            c.toolGrid = [
                { title: '抽奖有礼', icon: '🎁', link: { name: '', url: '/addon/home_service/user/pages/coupon/coupon' } },
                { title: '我的拼团', icon: '👥', link: { name: '', url: '/addon/home_service/user/pages/order/list' } },
                { title: '轻喜优品', icon: '🏪', link: { name: '', url: '/addon/home_service/user/pages/goods/category' } },
                { title: '我的秒杀', icon: '⏱', link: { name: '', url: '/addon/home_service/user/pages/order/list' } },
                { title: '客服', icon: '🎧', link: { name: '', url: '/addon/home_service/user/pages/member/help/help' } },
                { title: '收藏阿姨', icon: '♡', link: { name: '', url: '/addon/home_service/user/pages/member/collect/goods' } },
                { title: '面试阿姨', icon: '👩', link: { name: '', url: '/addon/home_service/user/pages/goods/category' } },
                { title: '我的评价', icon: '☆', link: { name: '', url: '/addon/home_service/user/pages/order/evaluate/list' } },
                { title: '意见反馈', icon: '✉', link: { name: '', url: '/addon/home_service/user/pages/member/feedback/feedback' } },
                { title: '投诉建议', icon: '✏', link: { name: '', url: '/addon/home_service/user/pages/member/feedback/feedback' } }
            ]
        }
        if (typeof c.showRecommendGoods === 'undefined') {
            c.showRecommendGoods = true
        }
    }
}

ensureDefaults()
watch(() => diyStore.editComponent.style, ensureDefaults)

const addFeatureCard = () => {
    diyStore.editComponent.featureCards.push({ title: '新入口', subTitle: '说明文案', bgColor: '#FFF9ED', icon: '★', link: { name: '' } })
}
const addMenuGroup = () => {
    diyStore.editComponent.menuGroups.push({ items: [{ icon: '★', iconColor: '#333333', title: '新功能', rightText: '', showDot: false, link: { name: '' } }] })
}
const addMenuItem = (gIdx: number) => {
    diyStore.editComponent.menuGroups[gIdx].items.push({ icon: '★', iconColor: '#333333', title: '新功能', rightText: '', showDot: false, link: { name: '' } })
}
const addOrderEntry = () => {
    diyStore.editComponent.orderEntries.push({ title: '新订单', bgColor: '#4A8DFF', icon: '📋', link: { name: '' } })
}
const addPromoCard = () => {
    diyStore.editComponent.promoCards.push({ title: '新活动', subTitle: '限时优惠', badge: '', bgColor: '#FFF6F5', imageUrl: '', link: { name: '' } })
}
const addToolItem = () => {
    diyStore.editComponent.toolGrid.push({ title: '新工具', icon: '☆', link: { name: '' } })
}
const addBenefit = () => {
    diyStore.editComponent.benefits.push({ id: 'mb_' + Date.now(), title: '新增权益', desc: '专属服务', iconUrl: '', link: { name: '' } })
}
const removeBenefit = (index: number) => {
    diyStore.editComponent.benefits.splice(index, 1)
}

defineExpose({})
</script>

<style lang="scss" scoped></style>