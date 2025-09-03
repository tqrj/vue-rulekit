<template>
    <div class="membership-selector">
        <div class="selector-container">
            <!-- 等级滑块 -->
            <div class="slider-section">
                <van-slider v-model="sliderValue" class="level-slider" @change="handleLevelChange"
                    inactive-color="rgba(255, 255, 255, 0.4)" active-color="linear-gradient( 243deg,
                    #F573B2 0%, #EA3EC5 100%), #D8D8D8" :step="1" :max="100" :min="0">
                    <template #button>
                        <div class="slider-handle"></div>
                    </template>
                </van-slider>
            </div>

                         <!-- 等级标签 -->
             <div class="level-labels">
                 <div class="level-label" :class="{ active: sliderValue <= 33 }">
                     普通会员
                 </div>
                 <div class="level-label" :class="{ active: sliderValue > 33 && sliderValue <= 66 }">
                     黄金会员
                 </div>
                 <div class="level-label" :class="{ active: sliderValue > 66 }">
                     黑金会员
                 </div>
             </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Emits {
    (e: 'level-change', level: number): void
}

const emit = defineEmits<Emits>()

// 滑块值 (0-100)
const sliderValue = ref(15)

// 计算当前等级
const currentLevel = computed(() => {
    if (sliderValue.value <= 33) return 0 // 普通会员
    if (sliderValue.value <= 66) return 1 // 黄金会员
    return 2 // 黑金会员
})

// 处理等级变化
const handleLevelChange = (value: number) => {
    sliderValue.value = value
    emit('level-change', currentLevel.value)
}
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





.slider-handle {
    width: .21rem;
    height: .21rem;
    border-radius: 50%;
    border: 1px solid #FFFFFF;
    background: linear-gradient(243deg, #F573B2 0%, #EA3EC5 100%), #D8D8D8;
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
