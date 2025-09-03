<template>
    <div class="page-container">
        <van-nav-bar title="VIP会员" left-arrow @click-left="handleBack" class="custom-nav-bar" />
        <main class="page-content">
            <!-- 会员等级选择器 -->
            <MembershipSelector @level-change="handleLevelChange" />
            <!-- VIP卡片轮播 -->
            <VipCardCarousel @card-change="handleCardChange" />
            <!-- 权益介绍 -->
            <VipRights />
        </main>
        
        <!-- 底部购买按钮 -->
        <VipBottomButton 
            :current-level="currentLevel" 
            @purchase="handlePurchase" 
        />
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import VipCardCarousel from '@/components/vip/VipCardCarousel.vue'
import MembershipSelector from '@/components/vip/MembershipSelector.vue'
import VipRights from '@/components/vip/VipRights.vue'
import VipBottomButton from '@/components/vip/VipBottomButton.vue'

const router = useRouter()

// 当前选中的等级
const currentLevel = ref(0)

// 返回上一页
const handleBack = () => {
    router.back()
}

// 处理卡片变化
const handleCardChange = (card: any) => {
    console.log('选择的卡片:', card)
    currentLevel.value = card.level
}

// 处理等级变化
const handleLevelChange = (level: number) => {
    console.log('选择的等级:', level)
    currentLevel.value = level
}

// 处理购买
const handlePurchase = (level: number) => {
    console.log('购买等级:', level)
    // 这里可以添加购买逻辑
}
</script>

<style lang="less" scoped>
.page-container {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: linear-gradient(224deg, #EA3EC5 0%, #4E00FD 50%, #58A1FD 100%), #D8D8D8;
    width: 100%;
    position: relative;
}

.page-container::before {
    content: '';
    position: absolute;
    top: 0;
    height: 11.63rem;
    background: url("@/assets/images/vippage.png") no-repeat 100% 100%;
    background-size: 100% 100%;
    pointer-events: none;
    width: 100%;
}

.page-content {
    flex: 1;
    overflow-y: auto;
    position: relative;
    z-index: 1;
}

.custom-nav-bar {
    background: transparent;
    position: relative;
    z-index: 2;

    :deep(.van-nav-bar__title) {
        font-weight: 600;
        font-size: .4rem;
        font-family: YouSheBiaoTiHei;
        color: #fff;
    }

    :deep(.van-nav-bar__left .van-icon) {
        color: #fff;
    }

    &::after {
        border-bottom-width: 0 !important;
    }
}
</style>
