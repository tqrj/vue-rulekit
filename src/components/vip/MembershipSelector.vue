<template>
    <div class="membership-selector">
        <div class="selector-container">
            <!-- 等级滑块 - 只读状态 (0-100范围) -->
            <div class="slider-section">
                <van-slider v-model="sliderValue" class="level-slider" :disabled="true"
                    inactive-color="rgba(255, 255, 255, 0.4)" active-color="linear-gradient( 243deg,
                    #F573B2 0%, #EA3EC5 100%), #D8D8D8" :step="1" :max="100" :min="0">
                    <template #button>
                        <div class="slider-handle"></div>
                    </template>
                </van-slider>
            </div>
            <!-- 等级标签 -->
            <div class="level-labels">
                <div v-for="(pkg, index) in vipPackages" :key="pkg.id" class="level-label"
                    :class="{ active: isLabelActive(index) }" :ref="el => setLabelRef(el, index)">
                    {{ pkg.level_name }}
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useVipStore } from '@/stores/vip'
import { useUserStore } from '@/stores/user'
import type { VipPackage } from '@/types/api'

interface Emits {
    (e: 'level-change', level: number): void
}

const emit = defineEmits<Emits>()

const vipStore = useVipStore()
const userStore = useUserStore()

// 获取VIP套餐数据
const vipPackages = computed(() => vipStore.sortedPackages)

// 滑块值 - 直接使用百分比 (0-100)
const sliderValue = ref(0)

// 存储标签元素的引用
const labelRefs = ref<any[]>([])

// 设置标签引用
const setLabelRef = (el: any, index: number) => {
    if (el) {
        labelRefs.value[index] = el
    }
}

// 根据VIP等级获取套餐信息
const getCurrentPackageByLevel = (level: number) => {
    return vipPackages.value.find(pkg => pkg.level === level)
}

// 判断标签是否激活（根据百分比范围）
const isLabelActive = (index: number) => {
    if (vipPackages.value.length === 0) return false

    // 计算每个标签对应的百分比范围
    const totalLabels = vipPackages.value.length
    const labelWidth = 100 / totalLabels
    const labelStart = index * labelWidth
    const labelEnd = (index + 1) * labelWidth

    // 如果滑块位置在标签范围内，则激活
    return sliderValue.value >= labelStart && sliderValue.value < labelEnd
}

// 根据用户VIP等级自动定位滑块位置
const updateSliderPosition = () => {
    const userVipLevel = userStore.vipLevel
    console.log('更新滑块位置 - 用户VIP等级:', userVipLevel, 'VIP套餐数量:', vipPackages.value.length)

    if (userVipLevel > 0 && vipPackages.value.length > 0) {
        // 找到用户当前VIP等级对应的套餐索引
        const packageIndex = vipPackages.value.findIndex(pkg => pkg.level === userVipLevel)
        console.log('找到套餐索引:', packageIndex, '套餐详情:', vipPackages.value)

        if (packageIndex !== -1) {
            // 使用标签位置计算滑块位置
            setTimeout(() => {
                calculateSliderPositionByLabel(packageIndex)
            }, 100) // 等待DOM渲染完成
        } else {
            console.log('未找到匹配的套餐，用户等级:', userVipLevel, '可用套餐:', vipPackages.value.map(p => p.level))
            // 如果没找到精确匹配，尝试找到最接近的等级
            const closestPackage = vipPackages.value.find(pkg => pkg.level <= userVipLevel)
            if (closestPackage) {
                const closestIndex = vipPackages.value.findIndex(pkg => pkg.level === closestPackage.level)
                setTimeout(() => {
                    calculateSliderPositionByLabel(closestIndex)
                }, 100)
            }
        }
    } else {
        console.log('条件不满足 - 用户VIP等级:', userVipLevel, '套餐数量:', vipPackages.value.length)
    }
}

// 根据标签位置计算滑块位置
const calculateSliderPositionByLabel = (targetIndex: number) => {
    if (labelRefs.value.length === 0 || !labelRefs.value[targetIndex]) {
        console.log('标签引用未准备好，使用默认索引')
        sliderValue.value = targetIndex
        return
    }

    const container = document.querySelector('.level-labels') as HTMLElement
    if (!container) {
        console.log('未找到标签容器')
        sliderValue.value = targetIndex
        return
    }

    const targetLabel = labelRefs.value[targetIndex] as HTMLElement
    const containerRect = container.getBoundingClientRect()
    const labelRect = targetLabel.getBoundingClientRect()

    // 计算标签在容器中的相对位置
    const labelCenterX = labelRect.left + labelRect.width / 2
    const containerLeft = containerRect.left
    const containerWidth = containerRect.width

    // 计算百分比位置 (0-100)
    const percentage = ((labelCenterX - containerLeft) / containerWidth) * 100
    console.log('标签中心位置:', labelCenterX, '容器左边界:', containerLeft, '容器宽度:', containerWidth, '计算百分比:', percentage)

    // 直接使用计算出的百分比
    sliderValue.value = Math.round(percentage)

    console.log('根据标签位置计算的百分比:', percentage, '最终滑块值:', sliderValue.value)
}



// 页面加载完成后自动定位滑块位置
onMounted(() => {
    console.log('组件挂载 - 初始用户VIP等级:', userStore.vipLevel, '初始套餐数量:', vipPackages.value.length)

    // 等待VIP数据加载完成后自动定位
    if (vipPackages.value.length > 0) {
        updateSliderPosition()
    } else {
        // 如果数据还没加载，监听数据变化
        const unwatch = watch(() => vipPackages.value, (newPackages: any[]) => {
            console.log('VIP套餐数据变化:', newPackages)
            if (newPackages.length > 0) {
                updateSliderPosition()
                unwatch() // 只执行一次
            }
        }, { immediate: true })
    }

    // 监听用户VIP等级变化
    const unwatchVipLevel = watch(() => userStore.vipLevel, (newVipLevel) => {
        console.log('用户VIP等级变化:', newVipLevel)
        if (newVipLevel > 0 && vipPackages.value.length > 0) {
            updateSliderPosition()
        }
    }, { immediate: true })
})
</script>

<style lang="less" scoped>
// 会员等级选择器
.membership-selector {
    padding: 0 .72rem;
}

.selector-container {
    position: relative;
    margin-top: .61rem;
}

// 滑块区域
.slider-section {
    position: relative;
}

.level-slider {
    width: 100%;
    height: 3px;
}

.slider-handle {
    width: .21rem;
    height: .21rem;
    border-radius: 50%;
    border: 1px solid #FFFFFF;
    background: linear-gradient(243deg, #F573B2 0%, #EA3EC5 100%), #D8D8D8;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

// 等级标签
.level-labels {
    display: flex;
    justify-content: space-around;
    align-items: center;
    margin-top: .35rem;
}

.level-label {
    font-family: PingFangSC, PingFang SC;
    font-weight: 500;
    font-size: .27rem;
    transition: all 0.3s ease;
    text-align: center;
    flex: 1;
    color: rgba(255, 255, 255, 0.4);

    &.active {
        color: #FFFFFF;
        font-weight: 600;
    }
}
</style>
