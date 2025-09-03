<template>
  <div class="bannerWrapper">
    <van-swipe class="Swipe" :autoplay="3000" :show-indicators="false" @change="onSwipeChange">
      <van-swipe-item v-for="(item, index) in bannerList" :key="index">
        <img :src="item.image" :alt="item.alt">
      </van-swipe-item>
    </van-swipe>
    <!-- 独立的自定义指示器 -->
    <div class="custom-indicator-wrapper">
      <div class="custom-indicator">
        <div 
          v-for="index in bannerList.length" 
          :key="index" 
          class="indicator-dot"
          :class="{ active: currentSwipeIndex + 1 === index }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface BannerItem {
  image: string
  alt: string
}

interface Props {
  bannerList?: BannerItem[]
}

const props = withDefaults(defineProps<Props>(), {
  bannerList: () => []
})

// 轮播图当前索引
const currentSwipeIndex = ref(0)

// 轮播图切换事件
const onSwipeChange = (index: number) => {
  currentSwipeIndex.value = index
}
</script>

<style lang="less" scoped>
.bannerWrapper {
  width: 100%;
  padding: 0 .35rem;
}

.Swipe {
  width: 100%;
  height: 100%;
}

.van-swipe-item {
  width: 100%;
  height: 100%;

  img {
    width: 100%;
    height: 100%;
  }
}

.custom-indicator-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 0 .35rem;
  position: relative;
  z-index: 10;
}

.custom-indicator {
  display: flex;
  gap: .21rem;
  align-items: center;
}

.indicator-dot {
  width: .85rem;
  height: .08rem;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 4px;
  transition: all 0.3s ease;

  &.active {
    width: 1.2rem;
    background: @primary-gradient;
    box-shadow: 0 2px 8px rgba(236, 82, 219, 0.3);
  }
}
</style>
