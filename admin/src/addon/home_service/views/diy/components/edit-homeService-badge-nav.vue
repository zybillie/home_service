<template>
    <!-- 内容 -->
    <div class="content-wrap" v-show="diyStore.editTab == 'content'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">基础设置</h3>
            <el-form label-width="95px" class="px-[10px]">
                <el-form-item label="风格样式">
                    <el-radio-group v-model="diyStore.editComponent.style">
                        <el-radio label="wanshifu">万师傅 5×3</el-radio>
                        <el-radio label="qingxi">轻喜 5×3 扁平</el-radio>
                        <el-radio label="style-1">标准网格</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="每行列数">
                    <el-radio-group v-model="diyStore.editComponent.rowCount">
                        <el-radio :label="4">4列</el-radio>
                        <el-radio :label="5">5列</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="首行胶囊托底">
                    <el-switch v-model="diyStore.editComponent.capsuleFirstRow" />
                </el-form-item>
                <el-form-item label="底部分页条">
                    <el-switch v-model="diyStore.editComponent.showPagination" />
                </el-form-item>
                <el-form-item label="开启分页轮播">
                    <el-switch v-model="diyStore.editComponent.enableSwiper" />
                    <span class="ml-[8px] text-[12px] text-[#909399]">超出每页数量自动滑动翻页</span>
                </el-form-item>
                <el-form-item label="每页显示数量" v-if="diyStore.editComponent.enableSwiper">
                    <div class="flex items-center gap-[8px]">
                        <el-input-number v-model="diyStore.editComponent.pageSize" :min="5" :max="30" :step="5" size="small" />
                        <span class="text-[12px] text-[#909399]">当前共 {{ diyStore.editComponent.list.length }} 项（{{ totalPages }} 页）</span>
                    </div>
                </el-form-item>
                <el-form-item label="首排图标尺寸">
                    <div class="flex items-center gap-[8px] w-full">
                        <el-slider v-model="diyStore.editComponent.topIconSize" :min="60" :max="140" :step="2" class="flex-1" />
                        <el-input-number v-model="diyStore.editComponent.topIconSize" :min="60" :max="140" :step="2" size="small" controls-position="right" class="!w-[82px]" />
                        <span class="text-[12px] text-[#909399]">rpx</span>
                    </div>
                </el-form-item>
                <el-form-item label="2/3排图标尺寸">
                    <div class="flex items-center gap-[8px] w-full">
                        <el-slider v-model="diyStore.editComponent.subIconSize" :min="48" :max="120" :step="2" class="flex-1" />
                        <el-input-number v-model="diyStore.editComponent.subIconSize" :min="48" :max="120" :step="2" size="small" controls-position="right" class="!w-[82px]" />
                        <span class="text-[12px] text-[#909399]">rpx</span>
                    </div>
                </el-form-item>
            </el-form>
        </div>

        <div class="edit-attr-item-wrap">
            <div class="flex items-center justify-between mb-[10px]">
                <h3>角标金刚区列表（纯图标，无图内字）</h3>
                <el-button type="primary" link @click="addItem">+ 添加类目</el-button>
            </div>
            <div
                v-for="(item, index) in diyStore.editComponent.list"
                :key="item.id || index"
                class="p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px] relative"
            >
                <div class="flex items-center justify-between mb-[8px]">
                    <span class="text-[13px] font-medium text-[#303133]">
                        第 {{ index + 1 }} 项
                        <span v-if="diyStore.editComponent.enableSwiper" class="text-[11px] font-normal text-[#909399] ml-[4px]">
                            (第 {{ Math.floor(index / (diyStore.editComponent.pageSize || 15)) + 1 }} 页)
                        </span>
                    </span>
                    <div class="flex items-center gap-[6px]">
                        <el-button link size="small" :disabled="index === 0" @click="moveItem(index, -1)">上移</el-button>
                        <el-button link size="small" :disabled="index === diyStore.editComponent.list.length - 1" @click="moveItem(index, 1)">下移</el-button>
                        <el-button type="danger" link size="small" @click="removeItem(index)">删除</el-button>
                    </div>
                </div>
                <el-form label-width="76px">
                    <el-form-item label="类目图标">
                        <upload-image v-model="item.imageUrl" :limit="1" />
                    </el-form-item>
                    <el-form-item label="类目名称">
                        <el-input v-model.trim="item.title" placeholder="请输入名称" clearable maxlength="8" show-word-limit />
                    </el-form-item>
                    <el-form-item label="角标文案">
                        <el-input
                            :model-value="item.badge || item.badgeText || ''"
                            @update:model-value="(val: string) => { item.badge = val; item.badgeText = val }"
                            placeholder="如：打孔开锁 / 年前抢（选填）"
                            clearable
                            maxlength="8"
                        />
                    </el-form-item>
                    <el-form-item label="角标配色">
                        <div class="flex items-center gap-[12px]">
                            <span class="text-[12px] text-[#909399]">底色</span>
                            <el-color-picker v-model="item.badgeBgColor" />
                            <span class="text-[12px] text-[#909399]">文字</span>
                            <el-color-picker v-model="item.badgeTextColor" />
                        </div>
                    </el-form-item>
                    <el-form-item label="跳转链接">
                        <diy-link v-model="item.link" />
                    </el-form-item>
                </el-form>
            </div>
        </div>

        <!-- 万师傅 底部 3 列入口卡 -->
        <div class="edit-attr-item-wrap" v-if="isWanshifuMode">
            <div class="flex items-center justify-between mb-[10px]">
                <h3>底部入口卡（宜家组装 / 企业服务 / 加入会员）</h3>
                <el-button type="primary" link @click="addEntryCard">+ 添加入口卡</el-button>
            </div>
            <el-form label-width="95px" class="px-[10px] mb-[8px]">
                <el-form-item label="显示入口卡">
                    <el-switch v-model="diyStore.editComponent.showEntryCards" />
                </el-form-item>
            </el-form>
            <template v-if="diyStore.editComponent.showEntryCards">
                <div
                    v-for="(ec, eIdx) in diyStore.editComponent.entryCards"
                    :key="eIdx"
                    class="p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]"
                >
                    <div class="flex items-center justify-between mb-[8px]">
                        <span class="text-[13px] font-medium text-[#303133]">入口卡 {{ eIdx + 1 }}</span>
                        <el-button type="danger" link size="small" @click="removeEntryCard(eIdx)">删除</el-button>
                    </div>
                    <el-form label-width="76px">
                        <el-form-item label="主标题">
                            <el-input v-model.trim="ec.title" placeholder="如：宜家组装" clearable maxlength="10" />
                        </el-form-item>
                        <el-form-item label="副标题">
                            <el-input v-model.trim="ec.sub" placeholder="如：合作平台" clearable maxlength="12" />
                        </el-form-item>
                        <el-form-item label="胶囊标签">
                            <el-input v-model.trim="ec.tag" placeholder="如：IKEA / 政企 / 省160" clearable maxlength="8" />
                        </el-form-item>
                        <el-form-item label="标签配色">
                            <div class="flex items-center gap-[12px]">
                                <span class="text-[12px] text-[#909399]">底色</span>
                                <el-color-picker v-model="ec.pillBg" />
                                <span class="text-[12px] text-[#909399]">文字</span>
                                <el-color-picker v-model="ec.pillColor" />
                            </div>
                        </el-form-item>
                        <el-form-item label="跳转链接">
                            <diy-link v-model="ec.link" />
                        </el-form-item>
                    </el-form>
                </div>
            </template>
        </div>

        <!-- 轻喜到家 左右双列不对称营销卡 + 底部悬浮新人条 -->
        <template v-if="isQingxiMode">
            <div class="edit-attr-item-wrap">
                <h3 class="mb-[10px]">双列不对称营销卡（年货节 / 拼团 / 闪购）</h3>
                <el-form label-width="95px" class="px-[10px]">
                    <el-form-item label="显示营销卡">
                        <el-switch v-model="diyStore.editComponent.showPromoGrid" />
                    </el-form-item>
                </el-form>
                <template v-if="diyStore.editComponent.showPromoGrid">
                    <div class="p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]">
                        <div class="text-[13px] font-medium text-[#303133] mb-[8px]">左侧主推大图卡</div>
                        <el-form label-width="76px">
                            <el-form-item label="主推图片">
                                <upload-image v-model="diyStore.editComponent.promoLeft.imageUrl" :limit="1" />
                            </el-form-item>
                            <el-form-item label="左上角标">
                                <el-input v-model.trim="diyStore.editComponent.promoLeft.badge" placeholder="如：家政年货节" clearable maxlength="12" />
                            </el-form-item>
                            <el-form-item label="底部标题">
                                <el-input v-model.trim="diyStore.editComponent.promoLeft.title" placeholder="如：新客优惠专区" clearable maxlength="12" />
                            </el-form-item>
                            <el-form-item label="跳转链接">
                                <diy-link v-model="diyStore.editComponent.promoLeft.link" />
                            </el-form-item>
                        </el-form>
                    </div>

                    <div class="p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]">
                        <div class="text-[13px] font-medium text-[#303133] mb-[8px]">右上拼团卡</div>
                        <el-form label-width="76px">
                            <el-form-item label="卡片图片">
                                <upload-image v-model="diyStore.editComponent.promoGroup.imageUrl" :limit="1" />
                            </el-form-item>
                            <el-form-item label="主标题">
                                <el-input v-model.trim="diyStore.editComponent.promoGroup.title" placeholder="如：限时拼团" clearable maxlength="10" />
                            </el-form-item>
                            <el-form-item label="红色标签">
                                <el-input v-model.trim="diyStore.editComponent.promoGroup.badge" placeholder="如：再送保洁单次" clearable maxlength="12" />
                            </el-form-item>
                            <el-form-item label="副标题">
                                <el-input v-model.trim="diyStore.editComponent.promoGroup.subTitle" placeholder="如：2人成团 免费洗鞋" clearable maxlength="16" />
                            </el-form-item>
                            <el-form-item label="按钮文案">
                                <el-input v-model.trim="diyStore.editComponent.promoGroup.btnText" placeholder="如：立即开团" clearable maxlength="8" />
                            </el-form-item>
                            <el-form-item label="跳转链接">
                                <diy-link v-model="diyStore.editComponent.promoGroup.link" />
                            </el-form-item>
                        </el-form>
                    </div>

                    <div class="p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]">
                        <div class="text-[13px] font-medium text-[#303133] mb-[8px]">右下限时闪购卡</div>
                        <el-form label-width="76px">
                            <el-form-item label="主标题">
                                <el-input v-model.trim="diyStore.editComponent.promoFlash.title" placeholder="如：限时闪购" clearable maxlength="10" />
                            </el-form-item>
                            <el-form-item label="倒计时">
                                <el-input v-model.trim="diyStore.editComponent.promoFlash.countdown" placeholder="如：20:14:46" clearable maxlength="12" />
                            </el-form-item>
                            <el-form-item label="跳转链接">
                                <diy-link v-model="diyStore.editComponent.promoFlash.link" />
                            </el-form-item>
                        </el-form>
                    </div>
                </template>
            </div>

            <div class="edit-attr-item-wrap">
                <h3 class="mb-[10px]">底部悬浮新人条</h3>
                <el-form label-width="85px" class="px-[10px]">
                    <el-form-item label="显示悬浮条">
                        <el-switch v-model="diyStore.editComponent.floatBar.show" />
                    </el-form-item>
                    <template v-if="diyStore.editComponent.floatBar.show">
                        <el-form-item label="前置文案">
                            <el-input v-model.trim="diyStore.editComponent.floatBar.prefix" placeholder="如：新人首单优惠" clearable maxlength="16" />
                        </el-form-item>
                        <el-form-item label="高亮金额">
                            <el-input v-model.trim="diyStore.editComponent.floatBar.highlight" placeholder="如：870元" clearable maxlength="10" />
                        </el-form-item>
                        <el-form-item label="按钮文案">
                            <el-input v-model.trim="diyStore.editComponent.floatBar.btnText" placeholder="如：登录领取" clearable maxlength="8" />
                        </el-form-item>
                        <el-form-item label="跳转链接">
                            <diy-link v-model="diyStore.editComponent.floatBar.link" />
                        </el-form-item>
                    </template>
                </el-form>
            </div>
        </template>
    </div>

    <!-- 样式 -->
    <div class="style-wrap" v-show="diyStore.editTab == 'style'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">外观样式</h3>
            <el-form label-width="85px" class="px-[10px]">
                <el-form-item label="背景颜色">
                    <el-color-picker v-model="diyStore.editComponent.bgColor" show-alpha />
                </el-form-item>
                <el-form-item label="标题颜色">
                    <el-color-picker v-model="diyStore.editComponent.titleColor" />
                </el-form-item>
                <el-form-item label="图标尺寸">
                    <el-slider v-model="diyStore.editComponent.iconSize" :min="28" :max="68" show-input size="small" />
                </el-form-item>
                <el-form-item label="图标圆角">
                    <el-slider v-model="diyStore.editComponent.iconRadius" :min="0" :max="32" show-input size="small" />
                </el-form-item>
            </el-form>
        </div>
        <slot name="style"></slot>
    </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import useDiyStore from '@/stores/modules/diy'

const diyStore = useDiyStore()
diyStore.editComponent.ignore = ['componentBgUrl']

const isQingxiMode = computed(() => {
    return diyStore.editComponent.style === 'qingxi' || String(diyStore.editComponent.id || '').startsWith('qx_')
})

const isWanshifuMode = computed(() => {
    return !isQingxiMode.value && (diyStore.editComponent.style === 'wanshifu' || String(diyStore.editComponent.id || '').startsWith('ws_'))
})

if (!Array.isArray(diyStore.editComponent.list)) {
    diyStore.editComponent.list = []
}
if (typeof diyStore.editComponent.capsuleFirstRow === 'undefined') {
    diyStore.editComponent.capsuleFirstRow = !isQingxiMode.value
}
if (typeof diyStore.editComponent.showPagination === 'undefined') {
    diyStore.editComponent.showPagination = !isQingxiMode.value
}
if (typeof diyStore.editComponent.enableSwiper === 'undefined') {
    diyStore.editComponent.enableSwiper = true
}
if (!diyStore.editComponent.pageSize || Number(diyStore.editComponent.pageSize) < 1) {
    diyStore.editComponent.pageSize = 15
}
if (!diyStore.editComponent.topIconSize || Number(diyStore.editComponent.topIconSize) < 1) {
    diyStore.editComponent.topIconSize = 96
}
if (!diyStore.editComponent.subIconSize || Number(diyStore.editComponent.subIconSize) < 1) {
    diyStore.editComponent.subIconSize = 72
}

const totalPages = computed(() => {
    const size = Math.max(1, Number(diyStore.editComponent.pageSize) || 15)
    return Math.max(1, Math.ceil((diyStore.editComponent.list?.length || 0) / size))
})
if (typeof diyStore.editComponent.showEntryCards === 'undefined') {
    diyStore.editComponent.showEntryCards = true
}
if (!Array.isArray(diyStore.editComponent.entryCards) || diyStore.editComponent.entryCards.length === 0) {
    diyStore.editComponent.entryCards = [
        { title: '宜家组装', sub: '合作平台', tag: 'IKEA', pillBg: '#EBF3FF', pillColor: '#1D4ED8', link: { name: 'HOME_SERVICE_GOODS_LIST', title: '服务列表', url: '/addon/home_service/user/pages/goods/list' } },
        { title: '企业服务', sub: '维修保养', tag: '政企', pillBg: '#FFF1EB', pillColor: '#EA580C', link: { name: 'HOME_SERVICE_GOODS_LIST', title: '服务列表', url: '/addon/home_service/user/pages/goods/list' } },
        { title: '加入会员', sub: '一单即回本', tag: '省160', pillBg: '#FFF0F0', pillColor: '#E11D48', link: { name: 'HOME_SERVICE_MEMBER_INDEX', title: '个人中心', url: '/addon/home_service/user/pages/member/index' } }
    ]
}
if (typeof diyStore.editComponent.showPromoGrid === 'undefined') {
    diyStore.editComponent.showPromoGrid = true
}
if (!diyStore.editComponent.promoLeft || typeof diyStore.editComponent.promoLeft !== 'object') {
    diyStore.editComponent.promoLeft = {
        imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_promo_left.png',
        badge: '家政年货节',
        title: '新客优惠专区',
        link: { name: 'HOME_SERVICE_GOODS_LIST', title: '服务列表', url: '/addon/home_service/user/pages/goods/list' }
    }
}
if (!diyStore.editComponent.promoGroup || typeof diyStore.editComponent.promoGroup !== 'object') {
    diyStore.editComponent.promoGroup = {
        title: '限时拼团',
        badge: '再送保洁单次',
        subTitle: '2人成团 免费洗鞋',
        btnText: '立即开团',
        imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_promo_group.png',
        link: { name: 'HOME_SERVICE_GOODS_LIST', title: '服务列表', url: '/addon/home_service/user/pages/goods/list' }
    }
}
if (!diyStore.editComponent.promoFlash || typeof diyStore.editComponent.promoFlash !== 'object') {
    diyStore.editComponent.promoFlash = {
        title: '限时闪购',
        countdown: '20:14:46',
        link: { name: 'HOME_SERVICE_GOODS_LIST', title: '服务列表', url: '/addon/home_service/user/pages/goods/list' }
    }
}
if (!diyStore.editComponent.floatBar || typeof diyStore.editComponent.floatBar !== 'object') {
    diyStore.editComponent.floatBar = {
        show: true,
        prefix: '新人首单优惠',
        highlight: '870元',
        btnText: '登录领取',
        link: { name: 'LOGIN', title: '登录', url: '/app/pages/auth/login' }
    }
}

const addItem = () => {
    diyStore.editComponent.list.push({
        id: 'bn_' + Date.now(),
        title: '新增类目',
        imageUrl: '',
        badge: '',
        badgeText: '',
        badgeBgColor: isQingxiMode.value ? '#FF3B4E' : '#FF4D2D',
        badgeTextColor: '#FFFFFF',
        link: { name: '' }
    })
}

const removeItem = (index: number) => {
    diyStore.editComponent.list.splice(index, 1)
}

const moveItem = (index: number, delta: number) => {
    const list = diyStore.editComponent.list
    const target = index + delta
    if (target < 0 || target >= list.length) return
    const [item] = list.splice(index, 1)
    list.splice(target, 0, item)
}

const addEntryCard = () => {
    diyStore.editComponent.entryCards.push({
        title: '新增入口',
        sub: '服务说明',
        tag: '推荐',
        pillBg: '#EBF3FF',
        pillColor: '#1D4ED8',
        link: { name: '' }
    })
}

const removeEntryCard = (index: number) => {
    diyStore.editComponent.entryCards.splice(index, 1)
}

defineExpose({})
</script>

<style lang="scss" scoped></style>
