<template>
    <div class="page-container">
        <van-nav-bar title="VIP会员" left-arrow @click-left="handleBack" class="custom-nav-bar" />
        <main class="page-content">
            <!-- 会员等级选择器 - 只读显示 -->
            <MembershipSelector />
            <!-- VIP卡片轮播 -->
            <VipCardCarousel :initial-level="currentLevel" @card-change="handleCardChange" />
            <!-- 权益介绍 -->
            <VipRights :current-level="currentLevel" />
        </main>

        <!-- 底部购买按钮 -->
        <VipBottomButton :current-level="currentLevel" @purchase="handlePurchase" />
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ref, onMounted, watch } from 'vue'
import { showToast } from 'vant'
import VipCardCarousel from '@/components/vip/VipCardCarousel.vue'
import MembershipSelector from '@/components/vip/MembershipSelector.vue'
import VipRights from '@/components/vip/VipRights.vue'
import VipBottomButton from '@/components/vip/VipBottomButton.vue'
import { switchVip, getVipPackages } from '@/api/home'
import { useUserStore } from '@/stores/user'
import { useVipStore } from '@/stores/vip'

const router = useRouter()
const userStore = useUserStore()
const vipStore = useVipStore()

// 当前选中的等级 - 默认选择第一个套餐
const currentLevel = ref(0)

// 页面加载时自动选择套餐
const initDefaultSelection = () => {
    if (vipStore.sortedPackages.length > 0) {
        // 如果用户已经开通了VIP，优先选择用户已开通的套餐
        if (userStore.isVip && userStore.vipLevel > 0) {
            const userPackage = vipStore.sortedPackages.find(pkg => pkg.level === userStore.vipLevel)
            if (userPackage) {
                currentLevel.value = userPackage.level
                console.log('自动选择用户已开通的VIP套餐:', userPackage.level_name)
                return
            }
        }

        // 如果没有开通VIP或找不到对应套餐，选择第一个套餐
        currentLevel.value = vipStore.sortedPackages[0].level
        console.log('选择默认VIP套餐:', vipStore.sortedPackages[0].level_name)
    }
}

// 返回上一页
const handleBack = () => {
    router.back()
}

// 处理卡片变化
const handleCardChange = (card: any) => {
    console.log('选择的卡片:', card)
    currentLevel.value = card.level
}



// 处理购买
const handlePurchase = async (level: number) => {
    try {
        // 直接使用当前选中的套餐，不需要重新查找
        const selectedPackage = vipStore.sortedPackages.find(pkg => pkg.level === currentLevel.value)

        if (!selectedPackage) {
            return
        }

        console.log('购买VIP套餐:', selectedPackage)

        // 调用购买/切换VIP接口
        const response = await switchVip(selectedPackage.id)

        if (response.code === 200) {
            showToast({
                message: response.msg,
                duration: 2000,
                position: 'bottom'
            })
            router.back()

            // 更新用户VIP等级
            userStore.updateVipLevel(selectedPackage.level)
            
        } else {
            showToast({
                message: response.msg || '购买失败，请重试',
                duration: 2000,
                position: 'bottom'
            })
        }
    } catch (error) {
        console.error('购买VIP失败:', error)
    }
}

// 页面加载完成后初始化默认选择
onMounted(async () => {
    try {
        // 初始化VIP store，尝试从localStorage加载数据
        vipStore.initializeStore()

        // 检查是否需要刷新数据
        if (vipStore.shouldRefreshData()) {
            console.log('VIP页面：VIP套餐数据需要刷新，请求API')
            // 获取VIP套餐
            const vipPackagesResult = await getVipPackages()

            if (vipPackagesResult.code === 200) {
                console.log('VIP页面获取VIP套餐成功:', vipPackagesResult)

                // 将VIP套餐信息存储到store（会自动保存到localStorage）
                const vipPackages = vipPackagesResult.data
                vipStore.setVipPackages(vipPackages)
            }
        } else {
            console.log('VIP页面：使用缓存的VIP套餐数据:', vipStore.sortedPackages.length, '个套餐')
        }

        // 等待VIP数据加载完成后设置默认选择
        if (vipStore.sortedPackages.length > 0) {
            initDefaultSelection()
        } else {
            // 如果数据还没加载，监听数据变化
            const unwatch = watch(() => vipStore.sortedPackages, (newPackages: any[]) => {
                if (newPackages.length > 0) {
                    initDefaultSelection()
                    unwatch() // 只执行一次
                }
            }, { immediate: true })
        }

    } catch (error) {
        console.error('VIP页面获取VIP套餐失败:', error)
        if (error instanceof Error) {
            vipStore.setError(error.message)
        } else {
            vipStore.setError('获取VIP套餐失败')
        }
    } finally {
        vipStore.setLoading(false)
    }
})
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
            background: url("@/assets/images/vippage.webp") no-repeat 100% 100%;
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
