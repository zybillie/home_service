<template>
    <!-- 内容 -->
    <div class="content-wrap" v-show="diyStore.editTab == 'content'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">排布风格与立式券卡（1:1 原版）</h3>
            <el-form label-width="90px" class="px-[10px]">
                <el-form-item label="排布模式">
                    <el-radio-group v-model="diyStore.editComponent.style">
                        <el-radio label="wanshifu">万师傅（左券+右横滑）</el-radio>
                        <el-radio label="qingxi">轻喜（纯横滑热门卡）</el-radio>
                    </el-radio-group>
                </el-form-item>
                <template v-if="diyStore.editComponent.style !== 'qingxi'">
                    <el-form-item label="显示立式券卡">
                        <el-switch v-model="diyStore.editComponent.showCoupon" />
                    </el-form-item>
                    <el-form-item label="券卡顶部标">
                        <el-input v-model.trim="diyStore.editComponent.headerTitle" placeholder="如：新人专享" clearable maxlength="12" />
                    </el-form-item>
                    <el-form-item label="礼券金额">
                        <el-input v-model.trim="diyStore.editComponent.couponAmount" placeholder="如：25" clearable maxlength="12" />
                    </el-form-item>
                    <el-form-item label="礼券说明">
                        <el-input v-model.trim="diyStore.editComponent.couponLabel" placeholder="如：无门槛券" clearable maxlength="16" />
                    </el-form-item>
                    <el-form-item label="领取按钮">
                        <el-input v-model.trim="diyStore.editComponent.couponBtnText" placeholder="如：立即领取" clearable maxlength="8" />
                    </el-form-item>
                    <el-form-item label="券卡链接">
                        <diy-link v-model="diyStore.editComponent.couponLink" />
                    </el-form-item>
                </template>
            </el-form>
        </div>

        <div class="edit-attr-item-wrap">
            <div class="flex items-center justify-between mb-[10px]">
                <h3>横滑商品小卡</h3>
                <el-button type="primary" link @click="addCard">+ 添加卡片</el-button>
            </div>
            <div
                v-for="(card, index) in diyStore.editComponent.cards"
                :key="card.id || index"
                class="p-[10px] mb-[12px] border border-solid border-[#ebeef5] rounded-[6px]"
            >
                <div class="flex items-center justify-between mb-[8px]">
                    <span class="text-[13px] font-medium text-[#303133]">卡片 {{ index + 1 }}</span>
                    <el-button type="danger" link size="small" @click="removeCard(index)">删除</el-button>
                </div>
                <el-form label-width="80px">
                    <el-form-item label="实拍主图">
                        <upload-image v-model="card.imageUrl" :limit="1" />
                    </el-form-item>
                    <el-form-item label="商品标题">
                        <el-input v-model.trim="card.title" placeholder="如：油烟机全拆洗" clearable maxlength="16" />
                    </el-form-item>
                    <el-form-item label="副标/原价">
                        <el-input
                            :model-value="card.subTitle || card.subtitle || ''"
                            @update:model-value="(val: string) => { card.subTitle = val; card.subtitle = val }"
                            placeholder="如：会员价 / 原价¥699.00"
                            clearable
                            maxlength="20"
                        />
                    </el-form-item>
                    <el-form-item label="现价/优惠">
                        <el-input v-model.trim="card.price" placeholder="如：125 / 45.8元/时起" clearable maxlength="16" />
                    </el-form-item>
                    <el-form-item label="左上角标">
                        <el-input
                            :model-value="card.badge || card.tag || ''"
                            @update:model-value="(val: string) => { card.badge = val; card.tag = val }"
                            placeholder="如：会员专享 / 新客专享"
                            clearable
                            maxlength="8"
                        />
                    </el-form-item>
                    <el-form-item label="右侧按钮">
                        <el-input v-model.trim="card.btnText" placeholder="如：立即抢购 / 新客专享" clearable maxlength="8" />
                    </el-form-item>
                    <el-form-item label="跳转链接">
                        <diy-link v-model="card.link" />
                    </el-form-item>
                </el-form>
            </div>
        </div>
    </div>

    <!-- 样式 -->
    <div class="style-wrap" v-show="diyStore.editTab == 'style'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">强调配色</h3>
            <el-form label-width="85px" class="px-[10px]">
                <el-form-item label="主强调色">
                    <el-color-picker v-model="diyStore.editComponent.bgStartColor" show-alpha />
                </el-form-item>
                <el-form-item label="辅强调色">
                    <el-color-picker v-model="diyStore.editComponent.bgEndColor" show-alpha />
                </el-form-item>
            </el-form>
        </div>
        <slot name="style"></slot>
    </div>
</template>

<script lang="ts" setup>
import useDiyStore from '@/stores/modules/diy'

const diyStore = useDiyStore()
diyStore.editComponent.ignore = ['componentBgUrl']

if (typeof diyStore.editComponent.showCoupon === 'undefined') {
    diyStore.editComponent.showCoupon = true
}
if (!Array.isArray(diyStore.editComponent.cards)) {
    diyStore.editComponent.cards = []
}

const addCard = () => {
    diyStore.editComponent.cards.push({
        id: 'pc_' + Date.now(),
        title: '油烟机全拆洗',
        subTitle: '会员价',
        subtitle: '会员价',
        price: '125',
        badge: '会员专享',
        tag: '会员专享',
        btnText: '立即抢购',
        imageUrl: '',
        link: { name: '' }
    })
}

const removeCard = (index: number) => {
    diyStore.editComponent.cards.splice(index, 1)
}

defineExpose({})
</script>

<style lang="scss" scoped></style>
