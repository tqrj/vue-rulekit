<template>
  <div class="page-container">
    <!-- 顶部区域 -->
    <header class="page-header">
      <!-- 导航栏 -->
      <TopNav :active-index="activeNavIndex" @nav-change="handleNavChange" />
    </header>
    <main class="page-content">
      <!-- 轮播图 -->
      <BannerSwipe :banner-list="bannerList" />
      <!-- 匹配推荐 -->
      <MatchRecommend :match-list="matchList" @item-click="handleMatchClick" />
      <!-- 匹配成功通知  -->
      <MatchSuccessNotice :notice-list="noticeList" />
      <!-- 精选陪玩 -->
      <FeaturedPlaymates @playmate-click="handlePlaymateClick" />
    </main>

    <!-- 底部Tabbar -->
    <TabBar />

    <!-- 公告弹窗 -->
    <AnnouncementModal v-model:show="showAnnouncement" :title="announcementTitle" :content="announcementContent"
      :confirm-text="announcementConfirmText" :desc="announcementDesc" @confirm="handleAnnouncementConfirm"
      @close="handleAnnouncementClose" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import TabBar from '@/components/TabBar.vue'
import TopNav from '@/components/home/TopNav.vue'
import BannerSwipe from '@/components/home/BannerSwipe.vue'
import MatchRecommend from '@/components/home/MatchRecommend.vue'
import MatchSuccessNotice from '@/components/home/MatchSuccessNotice.vue'
import FeaturedPlaymates from '@/components/home/FeaturedPlaymates.vue'
import AnnouncementModal from '@/components/common/AnnouncementModal.vue'
import { announcementUtils } from '@/utils/storage'
import bannerImage from '@/assets/images/banner.png'
import { useBasicStore } from '../stores/basic'
import { computed } from 'vue'

// 导航栏当前索引
const activeNavIndex = ref(0)

// 公告弹窗相关
const showAnnouncement = ref(false)
const announcementTitle = ref('信息公告')
const announcementDesc = ref('全城「搭子」紧急集合！')
const announcementContent = ref()
const announcementConfirmText = ref('我已知晓')

// 轮播图数据
const basicStore = useBasicStore()

// 从store获取轮播图数据，如果为空则使用默认数据
const bannerList = computed(() => {
  const storeBannerList = basicStore.bannerList
  if (storeBannerList && storeBannerList.length > 0) {
    // 将store中的字符串数组转换为组件需要的对象格式
    return storeBannerList.map((imageUrl, index) => ({
      image: imageUrl,
      alt: `Banner ${index + 1}`
    }))
  } else {
    // 使用默认数据
    return [
      { image: bannerImage, alt: 'Banner 1' },
    ]
  }
})

// 匹配推荐数据
const matchList = ref([
  { title: '玩伴匹配', desc: '5秒 速配游戏cp' },
  { title: '心动信号', desc: '一键即发' }
])

// 通知列表数据
const noticeList = ref([
  '赵小星星 玩家 与 张三 玩家匹配成功',
  '赵小星星 玩家 与 李四 玩家匹配成功'
])



// 导航切换事件
const handleNavChange = (index: number) => {
  activeNavIndex.value = index
  console.log('切换到导航:', index)
}

// 匹配推荐点击事件
const handleMatchClick = (item: any, index: number) => {
  console.log('点击匹配推荐:', item, index)
}

// 精选陪玩点击事件
const handlePlaymateClick = (playmate: any, index: number) => {
  console.log('点击精选陪玩:', playmate, index)
}

// 公告弹窗处理函数
const handleAnnouncementConfirm = () => {
  console.log('用户确认公告')
  // 标记当前会话已显示过公告
  sessionStorage.setItem('announcement_shown', 'true')
}

const handleAnnouncementClose = () => {
  console.log('用户关闭公告')
  // 标记当前会话已显示过公告
  sessionStorage.setItem('announcement_shown', 'true')
}

// 页面初始化时显示公告
onMounted(() => {
  // 检查当前会话是否已经显示过公告
  const hasShownInSession = sessionStorage.getItem('announcement_shown')

  if (!hasShownInSession) {
    // 延迟显示公告，确保页面完全加载
    setTimeout(() => {
      // 新增：检查store中的弹窗开关设置
      if (basicStore.noticePopupEnabled) {
        announcementContent.value = basicStore.noticeContent
        // 显示公告弹窗
        showAnnouncement.value = true
      } else {
        // 如果store中禁用了弹窗，则不显示
        console.log('公告弹窗已禁用')
      }
    }, 500)
  }
})
</script>

<style lang="less" scoped>
.page-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg,
      @bg-primary 0%,
      @bg-primary 30%,
      rgba(239, 241, 254, 0.8) 60%,
      rgba(239, 241, 254, 0.6) 80%,
      rgba(239, 241, 254, 0.3) 100%);

  .page-content {
    flex: 1; // 占据剩余空间
    overflow-y: auto; // 内容过多时可滚动
  }
}

.page-header {
  position: relative;
}

.page-container::before {
  content: '';
  position: absolute;
  top: 0;
  height: 7.36rem;
  background: url("@/assets/images/topbg.png") no-repeat 100% 100%;
  background-size: 100% 100%;
  pointer-events: none;
  width: 100%;
}
</style>
