<template>
  <div class="featured-page">
    <!-- 顶部导航栏 -->
    <header class="page-header">
      <TopNav :active-index="activeNavIndex" @nav-change="handleNavChange" />
      <!-- 游戏分类导航 -->
      <div class="game-categories">
        <div class="custom-tabs">
          <div v-for="(tab, index) in tabs" :key="tab.name" class="tab-item"
            :class="{ active: activeCategory === tab.name }" @click="onCategoryChange(tab.name)">
            <span class="tab-text">{{ tab.title }}</span>
          </div>
        </div>
      </div>
      <!-- 搜索框 -->
      <div class="search" @click="openFilter">
        <img src="@/assets/images/search.svg" alt="" class="search-icon">
        <div class="search-text">请输入关键字词</div>
      </div>
    </header>
    <!-- 主要内容区域 -->
    <main class="page-content">
      <!-- 滑动内容区域 -->
      <van-swipe ref="swipeRef" :active="activeCategoryIndex" @change="onSwipeChange" :show-indicators="false"
        class="content-swipe">
        <van-swipe-item>
          <FeaturedPlaymates :playmates-list="playmatesList" @playmate-click="handlePlaymateClick" />
        </van-swipe-item>

        <van-swipe-item>
          <div class="category-content">
            <div class="content-placeholder">
              <div class="placeholder-icon">🍬</div>
              <h3>消消乐游戏</h3>
              <p>经典三消游戏推荐</p>
            </div>
          </div>
        </van-swipe-item>

        <van-swipe-item>
          <div class="category-content">
            <div class="content-placeholder">
              <div class="placeholder-icon">⚔️</div>
              <h3>王者荣耀</h3>
              <p>MOBA游戏专区</p>
            </div>
          </div>
        </van-swipe-item>

        <van-swipe-item>
          <div class="category-content">
            <div class="content-placeholder">
              <div class="placeholder-icon">🎯</div>
              <h3>和平精英</h3>
              <p>吃鸡游戏专区</p>
            </div>
          </div>
        </van-swipe-item>

        <van-swipe-item>
          <div class="category-content">
            <div class="content-placeholder">
              <div class="placeholder-icon">🕵️</div>
              <h3>谁是卧底</h3>
              <p>社交推理游戏</p>
            </div>
          </div>
        </van-swipe-item>

        <van-swipe-item>
          <div class="category-content">
            <div class="content-placeholder">
              <div class="placeholder-icon">🕵️</div>
              <h3>谁是卧底2</h3>
              <p>社交推理游戏</p>
            </div>
          </div>
        </van-swipe-item>

        <van-swipe-item>
          <div class="category-content">
            <div class="content-placeholder">
              <div class="placeholder-icon">🎲</div>
              <h3>游戏分类1</h3>
              <p>更多游戏内容</p>
            </div>
          </div>
        </van-swipe-item>

        <van-swipe-item>
          <div class="category-content">
            <div class="content-placeholder">
              <div class="placeholder-icon">🎮</div>
              <h3>游戏分类2</h3>
              <p>更多游戏内容</p>
            </div>
          </div>
        </van-swipe-item>

        <van-swipe-item>
          <div class="category-content">
            <div class="content-placeholder">
              <div class="placeholder-icon">🏆</div>
              <h3>游戏分类3</h3>
              <p>更多游戏内容</p>
            </div>
          </div>
        </van-swipe-item>

        <van-swipe-item>
          <div class="category-content">
            <div class="content-placeholder">
              <div class="placeholder-icon">⭐</div>
              <h3>游戏分类4</h3>
              <p>更多游戏内容</p>
            </div>
          </div>
        </van-swipe-item>
      </van-swipe>
    </main>

    <!-- 底部Tabbar -->
    <TabBar />

    <!-- 筛选弹窗 -->
    <FilterModal 
      v-model:show="showFilterModal"
      @confirm="handleFilterConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, watch } from 'vue'
import TabBar from '@/components/TabBar.vue'
import TopNav from '@/components/featured/TopNav.vue'
import FeaturedPlaymates from '@/components/featured/FeaturedPlaymates.vue'
import FilterModal from '@/components/featured/FilterModal.vue'

// 导航栏当前索引
const activeNavIndex = ref(0)

// 游戏分类当前索引
const activeCategory = ref('all')
// 滑动索引
const activeCategoryIndex = ref(0)
// van-swipe 实例引用
const swipeRef = ref()

// 分类标签数据
const tabs = [
  { name: 'all', title: '全部' },
  { name: 'match3', title: '消消乐' },
  { name: 'honor', title: '王者荣耀' },
  { name: 'peace', title: '和平精英' },
  { name: 'undercover', title: '谁是卧底' },
  { name: 'undercover2', title: '谁是卧底2' },
  { name: 'game1', title: '游戏分类1' },
  { name: 'game2', title: '游戏分类2' },
  { name: 'game3', title: '游戏分类3' },
  { name: 'game4', title: '游戏分类4' }
]

// 导航切换事件
const handleNavChange = (index: number) => {
  activeNavIndex.value = index
}

// 分类切换事件
const onCategoryChange = (name: string) => {
  activeCategory.value = name
  // 同步滑动索引
  const index = tabs.findIndex(tab => tab.name === name)
  if (index !== -1) {
    // 强制更新 activeCategoryIndex
    activeCategoryIndex.value = index
    // 使用 nextTick 确保状态更新后再滚动
    nextTick(() => {
      // 直接调用 van-swipe 的切换方法
      if (swipeRef.value) {
        swipeRef.value.swipeTo(index)
      }
      scrollToActiveTab(index)
    })
  }
  console.log('切换到分类:', name, '索引:', index)
}

// 滑动切换事件
const onSwipeChange = (index: number) => {
  activeCategoryIndex.value = index
  // 同步分类名称
  if (tabs[index]) {
    activeCategory.value = tabs[index].name
  }
  // 滚动分类导航到对应位置
  scrollToActiveTab(index)
}



// 滚动到激活的标签
const scrollToActiveTab = (index: number) => {
  nextTick(() => {
    const tabsContainer = document.querySelector('.custom-tabs') as HTMLElement
    const activeTab = document.querySelector(`.tab-item:nth-child(${index + 1})`) as HTMLElement

    if (tabsContainer && activeTab) {
      const containerWidth = tabsContainer.offsetWidth
      const tabLeft = activeTab.offsetLeft
      const tabWidth = activeTab.offsetWidth
      const currentScrollLeft = tabsContainer.scrollLeft

      // 计算滚动位置，使激活的标签居中显示
      let scrollLeft = tabLeft - (containerWidth / 2) + (tabWidth / 2)

      // 边界处理：确保不会滚动到负值
      scrollLeft = Math.max(0, scrollLeft)

      // 边界处理：确保不会滚动超过最大滚动距离
      const maxScrollLeft = tabsContainer.scrollWidth - containerWidth
      scrollLeft = Math.min(scrollLeft, maxScrollLeft)

      // 只有当需要滚动时才执行滚动
      if (Math.abs(currentScrollLeft - scrollLeft) > 10) {
        tabsContainer.scrollTo({
          left: scrollLeft,
          behavior: 'smooth'
        })
      }
    }
  })
}


// 精选陪玩点击事件
const handlePlaymateClick = (playmate: any, index: number) => {
  console.log('点击精选陪玩:', playmate, index)
}

// 打开筛选弹窗
const openFilter = () => {
  showFilterModal.value = true
}

// 筛选确认事件
const handleFilterConfirm = (filters: any) => {
  console.log('筛选条件:', filters)
  // 这里可以根据筛选条件过滤数据
}
// 筛选弹窗显示状态
const showFilterModal = ref(false)

// 精选陪玩数据
const playmatesList = ref([
  {
    id: 'playmate_1',
    name: 'QN.因子.温柔话多',
    location: '浙江',
    age: 22,
    gender: 'female' as const,
    zodiac: '摩羯座',
    height: '168cm',
    description: '可可爱爱的娱乐陪玩,陪你聊天,陪你无聊,让你不再孤单,随时在线',
    avatarColor: '#FFB6C1',
    isCollected: false
  },
  {
    id: 'playmate_2',
    name: '绫子(软糖)',
    location: '上海',
    age: 22,
    gender: 'female' as const,
    zodiac: '摩羯座',
    height: '168cm',
    description: '只会玩辅助,不坑,技术稳定,配合默契',
    avatarColor: '#DDA0DD',
    isCollected: true
  },
  {
    id: 'playmate_3',
    name: '开心猪肉炖粉条',
    location: '江苏',
    age: 23,
    gender: 'male' as const,
    zodiac: '摩羯座',
    height: '183cm',
    description: '带飞王者荣耀,想要升级的找我,专业陪玩,技术过硬,包你满意',
    avatarColor: '#87CEEB',
    isCollected: false
  },
  {
    id: 'playmate_4',
    name: '猛犸象',
    location: '韩国',
    age: 22,
    gender: 'female' as const,
    zodiac: '摩羯座',
    height: '168cm',
    description: '可可爱爱的娱乐陪玩,陪你聊天,陪你无聊,声音甜美,性格温柔',
    avatarColor: '#F0E68C',
    isCollected: true
  }
])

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
