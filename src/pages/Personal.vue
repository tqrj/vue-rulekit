<template>
  <div class="featured-page">
    <!-- 顶部导航栏 -->
    <header class="page-header">
      <TopNav :active-index="activeNavIndex" @nav-change="handleNavChange" />
    </header>
    <!-- 主要内容区域 -->
    <main class="page-content">
      <FeaturedPlaymates   @playmate-click="handlePlaymateClick" />

    </main>
    <!-- 底部Tabbar -->
    <TabBar />
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, watch } from 'vue'
import TabBar from '@/components/TabBar.vue'
import TopNav from '@/components/personal/PersonalTopNav.vue'
import FeaturedPlaymates from '@/components/personal/PersonalFeaturedPlaymates.vue'

// 导航栏当前索引
const activeNavIndex = ref(0)




// 导航切换事件
const handleNavChange = (index: number) => {
  activeNavIndex.value = index
}

// 精选陪玩点击事件
const handlePlaymateClick = (playmate: any, index: number) => {
  console.log('点击精选陪玩:', playmate, index)
}

 
</script>

<style lang="less" scoped>
.featured-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg,
      rgba(167, 139, 250, 0.1) 0%,
      rgba(239, 241, 254, 0.8) 50%,
      rgba(239, 241, 254, 0.6) 100%);
  overflow: hidden;
}

.page-header {
  position: relative;
  z-index: 10;
  flex-shrink: 0;
}

.page-content {
  flex: 1;
  overflow-y: auto;
  position: relative;
}

.featured-page {
  position: relative;
}

.featured-page::before {
  content: '';
  position: absolute;
  top: 0;
  height: 7.36rem;
          background: url("@/assets/images/topbg.webp") no-repeat 100% 100%;
  background-size: 100% 100%;
  pointer-events: none;
  width: 100%;
}

.game-categories {
  padding: 0 .4rem;
  position: sticky;
  top: 0;
  z-index: 5;
  flex-shrink: 0;
}

// 自定义标签样式
.custom-tabs {
  display: flex;
  align-items: center;
  padding: 0;
  backdrop-filter: blur(.27rem);
  overflow-x: auto;
  scrollbar-width: none;
  /* Firefox */
  -ms-overflow-style: none;
  /* IE and Edge */

  /* 隐藏滚动条 */
  &::-webkit-scrollbar {
    display: none;
  }

  /* 确保内容不换行 */
  white-space: nowrap;
  flex-wrap: nowrap;
}

.tab-item {
  font-family: 'PingFang', 'PingFang SC', sans-serif;
  font-weight: 500;
  font-size: .37rem;
  color: #33384B;
  position: relative;
  margin: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  flex-shrink: 0;

  /* 防止压缩 */
  &:not(:first-child) {
    margin-left: 1.01rem;
  }

  &.active {
    color: #333333;
    font-weight: 600;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: .8rem;
      height: .21rem;
      background: linear-gradient(180deg, #F78AEF 0%, #EC52DB 100%);
      border-radius: 0.11rem;
      z-index: 1;
    }
  }

  &:hover {
    color: #333333;
  }
}

.tab-text {
  position: relative;
  z-index: 2;
}

.category-content {
  min-height: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
  background: transparent;
}

.content-placeholder {
  text-align: center;
  padding: 40px 30px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  max-width: 280px;
  width: 100%;
  backdrop-filter: blur(10px);

  .placeholder-icon {
    font-size: 48px;
    margin-bottom: 16px;
  }

  h3 {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-size: 18px;
    font-weight: 600;
    color: #333333;
    margin-bottom: 8px;
  }

  p {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-size: 14px;
    color: #666666;
    line-height: 1.4;
    margin: 0;
  }
}

.search {
  height: 1.07rem;
  background: #FFFFFF;
  border-radius: .27rem;
  padding: 0 .53rem;
  box-sizing: border-box;
  margin: .4rem .4rem;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:active {
    background: #F5F5F5;
  }

  .search-icon {
    width: .32rem;
    height: .32rem;
  }

  .search-text {
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .37rem;
    color: #CACDD6;
    margin-left: .19rem;
  }
}

.content-swipe {
  flex: 1;
  overflow: hidden;
}

:deep(.van-swipe) {
  height: 100%;
}

:deep(.van-swipe-item) {
  height: 100%;
  overflow-y: auto;
}

.test-content {
  margin-top: 2rem;
  padding: 0 .4rem;
}

.test-item {
  background: rgba(255, 255, 255, 0.8);
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: .5rem;
  text-align: center;
  font-family: 'PingFang', 'PingFang SC', sans-serif;
  color: #333;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
