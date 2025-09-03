<template>
    <div class="vip-carousel">
        <swiper :modules="[SwiperNavigation, SwiperPagination]" :slides-per-view="1.2" :space-between="10"
            :centered-slides="true" :initial-slide="0" :loop="false" :navigation="false" :pagination="false"
            @swiper="onSwiper" @slideChange="onSlideChange" class="vip-swiper">
            <swiper-slide v-for="(card, index) in vipCards" :key="index" class="vip-slide" @click="selectCard(index)">
                <div class="vip-card">
                    <img :src="card.image" :alt="card.title" class="card-image">
                    <div class="vip-card-content">
                        <div class="vip-card-status font-pingfang">{{ card.statusText }}</div>
                        <div class="vip-card-title font-pingfang">{{ card.title }}</div>
                        <div class="vip-card-description font-pingfang">{{ card.description }}</div>
                    </div>
                </div>
            </swiper-slide>
        </swiper>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation as SwiperNavigation, Pagination as SwiperPagination } from 'swiper/modules'

// 导入图片资源
import vip0Image from '@/assets/images/vip0.png'
import vip1Image from '@/assets/images/vip1.png'
import vip2Image from '@/assets/images/vip2.png'

interface VipCard {
    id: number
    title: string
    description: string
    image: string
    status: 'locked' | 'unlocked' | 'current'
    statusText: string
    level: number
}

interface Props {
    cards?: VipCard[]
}

interface Emits {
    (e: 'card-change', card: VipCard): void
}

const props = withDefaults(defineProps<Props>(), {
    cards: () => []
})

const emit = defineEmits<Emits>()

// 默认VIP卡片数据
const defaultVipCards: VipCard[] = [
    {
        id: 0,
        title: '普通会员',
        description: '里程值达到50可解锁当前等级',
        image: vip0Image,
        status: 'locked',
        statusText: '未解锁',
        level: 0
    },
    {
        id: 1,
        title: '黄金会员',
        description: '里程值达到100可解锁当前等级',
        image: vip1Image,
        status: 'locked',
        statusText: '未解锁',
        level: 1
    },
    {
        id: 2,
        title: '黑金会员',
        description: '里程值达到200可解锁当前等级',
        image: vip2Image,
        status: 'locked',
        statusText: '未解锁',
        level: 2
    }
]

const vipCards = computed(() => props.cards.length > 0 ? props.cards : defaultVipCards)

const currentIndex = ref(0)
let swiperInstance: any = null

// 选择卡片
const selectCard = (index: number) => {
    currentIndex.value = index
    emit('card-change', vipCards.value[index])
}

// Swiper 初始化
const onSwiper = (swiper: any) => {
    swiperInstance = swiper
}

// 处理轮播变化
const onSlideChange = (swiper: any) => {
    currentIndex.value = swiper.activeIndex
    emit('card-change', vipCards.value[swiper.activeIndex])
}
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
    color: #3B3761;
    margin-top: .8rem;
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
