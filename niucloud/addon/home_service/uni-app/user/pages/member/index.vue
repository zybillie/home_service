<template>
    <view :style="themeColor()">

        <loading-page :loading="diy.getLoading()"></loading-page>

        <view v-show="!diy.getLoading()">

            <!-- 自定义模板渲染 -->
            <view class="diy-template-wrap bg-index" :style="diy.pageStyle()">

                <diy-group ref="diyGroupRef" :data="diy.data" />

            </view>

        </view>

        <!-- #ifdef MP-WEIXIN -->
        <!-- 小程序隐私协议 -->
        <wx-privacy-popup ref="wxPrivacyPopupRef"></wx-privacy-popup>
        <!-- #endif -->

        <!-- 原生 tabBar 已接管用户端底部菜单，旧 DIY tabbar 不再渲染，避免双底部栏 -->
    </view>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue';
import { useDiy } from '@/hooks/useDiy'
import { useShare } from '@/hooks/useShare'
import diyGroup from '@/addon/components/diy/group/index.vue'
import useMemberStore from '@/stores/member'
import useDiyStore from '@/app/stores/diy'
import { onShow } from '@dcloudio/uni-app'
import { shouldReloadHomeServiceTab, consumeHomeServiceTabReload } from '@/utils/homeServiceTabCache'
import { onHomeServiceUserTabShow } from '@/utils/homeServiceNativeTabBar'

const { setShare } = useShare()
// 会员信息
const memberStore = useMemberStore()
const diyStore = useDiyStore()
const userInfo = computed(() => memberStore.info)

const diy = useDiy({
    name: 'DIY_HOME_SERVICE_MEMBER_INDEX',
    shouldRefresh: () => shouldReloadHomeServiceTab('member')
})

const diyGroupRef = ref(null)

const wxPrivacyPopupRef: any = ref(null)

// 监听页面加载
diy.onLoad();

// 监听页面显示
diy.onShow((data: any) => {
    let share = data.share ? JSON.parse(data.share) : null;
    setShare(share);
    if (consumeHomeServiceTabReload('member')) {
        diyGroupRef.value?.refresh();
        if (userInfo.value) {
            useMemberStore().getMemberInfo()
        }
    }
    // #ifdef MP
    nextTick(() => {
        if (wxPrivacyPopupRef.value) wxPrivacyPopupRef.value.proactive();
    })
    // #endif
});

onShow(() => {
    onHomeServiceUserTabShow();
});

// 监听页面隐藏
diy.onHide();

// 监听页面卸载
diy.onUnload();

// 监听滚动事件
diy.onPageScroll()
</script>
<style lang="scss" scoped>
@import '@/styles/diy.scss';
@import '@/addon/home_service/user/style/index.scss';

</style>
<style lang="scss">
.diy-template-wrap {
    /* #ifdef MP */
    .child-diy-template-wrap {
        ::v-deep .diy-group {
            > .draggable-element.top-fixed-diy {
                display: block !important;
            }
        }
    }

    /* #endif */
}
</style>
