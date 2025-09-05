<template>
    <div class="carousel-container">
        <!-- 自定义指示器 -->
        <div class="custom-indicator">
            {{ currentIndex + 1 }}/{{ carouselItems.length }}
        </div>

        <van-swipe :autoplay="3000" :show-indicators="false" :loop="true" class="carousel-swipe" @change="handleChange">
            <van-swipe-item v-for="(item, index) in carouselItems" :key="index">
                <img :src="item.src" :alt="`陪玩头像${index + 1}`" class="carousel-image" />
            </van-swipe-item>
        </van-swipe>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface CarouselItem {
    id: number
    src: string
}

interface Props {
    carouselItems?: CarouselItem[]
}

const props = withDefaults(defineProps<Props>(), {
    carouselItems: () => [
        { id: 1, src: '/src/assets/images/lunbo.webp' },
    ]
})

// 轮播数据 - 使用传入的数据或默认数据
const carouselItems = computed(() => props.carouselItems)

const currentIndex = ref(0)

// 处理轮播切换事件
const handleChange = (index: number) => {
    currentIndex.value = index
}
</script>

<style lang="less" scoped>
.carousel-container {
    position: relative;
    width: 100%;
    height: 12.16rem;
    overflow: hidden;
}

.carousel-swipe {
    height: 100%;
}

.carousel-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

// 自定义指示器样式
.custom-indicator {
    position: absolute;
    top: .27rem;
    right: .43rem;
    background: rgba(0, 0, 0, 0.4);
    color: white;
    padding: .16rem .24rem;
    border-radius: .32rem;
    font-family: PingFang, PingFang SC, sans-serif;
    font-weight: 500;
    z-index: 10;
    backdrop-filter: blur(10px);
    font-size: .27rem;
}
</style>
