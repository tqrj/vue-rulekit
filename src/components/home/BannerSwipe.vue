<template>
  <div class="bannerWrapper">
    <van-swipe class="Swipe" :autoplay="3000" :show-indicators="false" @change="onSwipeChange">
      <van-swipe-item v-for="(item, index) in bannerList" :key="index" @click="handleBannerClick(item)">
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
import { bannerClick } from '@/api/home'

interface BannerItem {
  id: string | number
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

// 轮播图点击事件
const handleBannerClick = async (item: BannerItem) => {
  if (item.id === 'default') {
    return
  }
  try {
    // 调用轮播图点击统计接口
    await bannerClick(item.id)
    console.log('轮播图点击统计成功:', item.id)
  } catch (error) {
    console.error('轮播图点击统计失败:', error)
  }
  
  // 这里可以添加其他点击处理逻辑，比如跳转等
  console.log('点击轮播图:', item)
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
