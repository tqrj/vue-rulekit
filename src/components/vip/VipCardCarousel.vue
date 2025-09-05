<template>
    <div class="vip-carousel">
        <swiper :modules="[SwiperNavigation, SwiperPagination]" :slides-per-view="1.2" :space-between="10"
            :centered-slides="true"  :loop="false" :navigation="false" :pagination="false"
            @swiper="onSwiper" @slideChange="onSlideChange" class="vip-swiper">
            <swiper-slide v-for="(card, index) in vipCards" :key="card.id" class="vip-slide" @click="selectCard(index)">
                <div class="vip-card">
                    <img :src="getVipImage(card.level)" :alt="card.name" class="card-image">
                                         <div class="vip-card-content">
                         <div class="vip-card-status font-pingfang">{{ getStatusText(card.level) }}</div>
                         <div class="vip-card-title font-pingfang">{{ card.level_name }} · {{ card.days }}天</div>
                         <div class="vip-card-price font-pingfang">
                             <span class="current-price">{{ card.price }}U</span>
                             <span class="original-price">{{ card.orig_price }}U</span>
                         </div>
                     </div>
                </div>
            </swiper-slide>
        </swiper>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation as SwiperNavigation, Pagination as SwiperPagination } from 'swiper/modules'
import { useVipStore } from '@/stores/vip'
import { useUserStore } from '@/stores/user'
import type { VipPackage } from '@/types/api'

// 导入图片资源
import vip0Image from '@/assets/images/vip0.webp'
import vip1Image from '@/assets/images/vip1.webp'
import vip2Image from '@/assets/images/vip2.webp'

interface Props {
    cards?: VipPackage[]
    initialLevel?: number // 添加初始等级属性
}

interface Emits {
    (e: 'card-change', card: VipPackage): void
}

const props = withDefaults(defineProps<Props>(), {
    cards: () => [],
    initialLevel: 0
})

const emit = defineEmits<Emits>()

const vipStore = useVipStore()
const userStore = useUserStore()

// 获取VIP卡片数据
const vipCards = computed(() => {
    if (props.cards.length > 0) {
        return props.cards
    }
    // 如果没有传入cards，则使用store中的数据
    return vipStore.sortedPackages
})

const currentIndex = ref(0)
let swiperInstance: any = null

// 根据VIP等级获取对应的图片
const getVipImage = (level: number): string => {
    const imageMap: Record<number, string> = {
        1: vip1Image, // 基础VIP - 黄金会员
        2: vip2Image, // 铂金VIP - 星钻会员
        3: vip0Image  // 钻石VIP - 黑钻会员
    }
    return imageMap[level] || vip0Image
}

// 根据VIP等级获取状态文本
const getStatusText = (level: number): string => {
    // 获取用户当前VIP等级
    const userVipLevel = userStore.vipLevel
    
    // 如果用户VIP等级大于等于当前卡片等级，则已解锁
    if (userVipLevel == level) {
        return '已解锁'
    }
    
    // 否则未解锁
    return '未解锁'
}

// 选择卡片
const selectCard = (index: number) => {
    currentIndex.value = index
    emit('card-change', vipCards.value[index])
}

// Swiper 初始化
const onSwiper = (swiper: any) => {
    console.log('Swiper初始化完成')
    swiperInstance = swiper
    
    // 通过VIP等级找到对应套餐的下标
    if (props.initialLevel > 0 && vipCards.value.length > 0) {
        const targetIndex = vipCards.value.findIndex(card => card.level === props.initialLevel)
        console.log('VIP等级:', props.initialLevel, '找到套餐下标:', targetIndex, '套餐列表:', vipCards.value.map(c => c.level))
        
        if (targetIndex !== -1) {
            // 移动到对应下标位置
            console.log('开始移动到下标:', targetIndex)
            swiperInstance.slideTo(targetIndex, 300) // 300ms的过渡动画
            currentIndex.value = targetIndex
            console.log('移动完成，当前索引:', currentIndex.value)
        } else {
            console.log('未找到对应等级的VIP套餐')
        }
    } else {
        console.log('条件不满足 - initialLevel:', props.initialLevel, 'vipCards数量:', vipCards.value.length)
    }
}

// 处理轮播变化
const onSlideChange = (swiper: any) => {
    currentIndex.value = swiper.activeIndex
    emit('card-change', vipCards.value[swiper.activeIndex])
}

// 获取初始幻灯片索引
const getInitialSlideIndex = () => {
    if (props.initialLevel > 0) {
        return vipCards.value.findIndex(card => card.level === props.initialLevel)
    }
    return 0
}

// 监听initialLevel变化，自动滑动到对应套餐
watch(() => props.initialLevel, (newLevel) => {
    console.log('initialLevel变化:', newLevel)
    if (newLevel > 0 && swiperInstance && vipCards.value.length > 0) {
        nextTick(() => {
            const targetIndex = vipCards.value.findIndex(card => card.level === newLevel)
            if (targetIndex !== -1) {
                console.log('监听器触发：移动到VIP套餐:', newLevel, '索引:', targetIndex)
                swiperInstance.slideTo(targetIndex, 300)
                currentIndex.value = targetIndex
            }
        })
    }
})

// 监听vipCards变化，确保数据加载完成后能正确定位
watch(() => vipCards.value, (newCards) => {
    console.log('vipCards变化，数量:', newCards.length)
    if (newCards.length > 0 && props.initialLevel > 0 && swiperInstance) {
        nextTick(() => {
            const targetIndex = newCards.findIndex(card => card.level === props.initialLevel)
            if (targetIndex !== -1) {
                console.log('数据加载完成：移动到VIP套餐:', props.initialLevel, '索引:', targetIndex)
                swiperInstance.slideTo(targetIndex, 300)
                currentIndex.value = targetIndex
            }
        })
    }
}, { immediate: true })


</script>

<style lang="less" scoped>
.vip-carousel {
    width: 100%;
    margin-top: .13rem;
    overflow: hidden;
}

.vip-swiper {
    width: 100%;
}

.vip-slide {
    display: flex;
    justify-content: center;
    align-items: center;
}

.vip-card {
    width: 8.37rem;
    height: 5.33rem;
    position: relative;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s ease;
}

.vip-card-content {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    padding: 0 .4rem;
}

.vip-card-title {
    font-weight: 500;
    font-size: .45rem;
    color: #3B3761;
    margin-top: 1.47rem;
}

.vip-card-description {
    font-weight: 400;
    font-size: .27rem;
    color: #3B3761;
    margin-top: .27rem;
}

.vip-card-status {
    font-weight: 500;
    font-size: .29rem;
    color: #FFFFFF;
    margin-top: .8rem;
}

.vip-card-price {
    margin-top: .27rem;
    display: flex;
    align-items: center;
    gap: .27rem;
}

.current-price {
    font-weight: 600;
    font-size: .37rem;
    color: #EA3EC5;
}

.original-price {
    font-weight: 400;
    font-size: .27rem;
    color: #9CA3AF;
    text-decoration: line-through;
}

.card-image {
    width: 100%;
    object-fit: cover;
}

// Swiper 基础样式
:deep(.swiper) {
    width: 100%;
    height: 100%;
}

:deep(.swiper-wrapper) {
    display: flex;
    align-items: center;
}

:deep(.swiper-slide) {
    transition: transform 0.3s ease;
    display: flex;
    justify-content: center;
    align-items: center;
}

:deep(.swiper-slide-active) {
    transform: scale(1.05);
}

:deep(.swiper-slide-prev),
:deep(.swiper-slide-next) {
    transform: scale(0.95);
    opacity: 0.8;
}
</style>

