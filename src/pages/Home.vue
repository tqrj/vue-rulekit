<template>
  <div class="page-container">
    <!-- 顶部区域 -->
    <header class="page-header">
      <!-- 导航栏 -->
      <TopNav :active-index="activeNavIndex" @nav-change="handleNavChange" @notice-click="handleNoticeClick" />
    </header>
    <main class="page-content">
      <!-- 轮播图 -->
      <BannerSwipe :banner-list="bannerList" />
      <!-- 匹配推荐 -->
      <MatchRecommend :match-list="matchList" @item-click="handleMatchClick" />
      <!-- 匹配成功通知  -->
      <MatchSuccessNotice :notice-list="noticeList" />
      <!-- 精选陪玩 -->
      <FeaturedPlaymates ref="featuredPlaymatesRef" @playmate-click="handlePlaymateClick" />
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
import bannerImage from '@/assets/images/banner.webp'
import { useBasicStore } from '../stores/basic'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

// 导航栏当前索引
const activeNavIndex = ref(0)

// 路由实例
const router = useRouter()

// FeaturedPlaymates组件引用
const featuredPlaymatesRef = ref()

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
    // 检查数据结构类型，支持向后兼容
    const firstItem = storeBannerList[0]
    if (typeof firstItem === 'string') {
      // 旧格式：string[]，转换为新格式
      return (storeBannerList as unknown as string[]).map((imageUrl, index) => ({
        id: `banner_${index}`,
        image: imageUrl,
        alt: `Banner ${index + 1}`
      }))
    } else if (firstItem && typeof firstItem === 'object' && 'url' in firstItem) {
      // 新格式：Array<{id, url}>
      return (storeBannerList as Array<{ id: string | number, url: string }>).map((banner, index) => ({
        id: banner.id,
        image: banner.url,
        alt: `Banner ${index + 1}`
      }))
    }
  }

  // 使用默认数据
  return [
    { id: 'default', image: bannerImage, alt: 'Banner 1' },
  ]
})

// 匹配推荐数据
const matchList = ref([
  { title: '搜索匹配', desc: 'AI 智能搜索' },
  { title: '心动信号', desc: '一键即发' },
])

// 通知列表数据
const noticeList = computed(() => {
  // 从基础信息中获取notice_content
  const storeNoticeContent = basicStore.noticeContent
  if (storeNoticeContent && storeNoticeContent.trim() !== '') {
    // 如果notice_content不为空，将其作为通知内容
    return storeNoticeContent
  } else {
    // 如果notice_content为空，返回空字符串
    return ''
  }
})

const handleNoticeClick = () => {
  // 显示公告弹窗
  announcementContent.value = basicStore.noticeContent
  showAnnouncement.value = true
}
// 导航切换事件
const handleNavChange = (index: number) => {
  activeNavIndex.value = index
  console.log('切换到导航:', index)
}

// 匹配推荐点击事件
const handleMatchClick = (item: any, index: number) => {
  console.log('点击匹配推荐:', item, index)

  // 根据不同的匹配推荐项跳转到不同页面
  if (index=== 0) {
    // 打开FeaturedPlaymates组件中的筛选组件
    console.log('打开搜索组件')
    if (featuredPlaymatesRef.value) {
      featuredPlaymatesRef.value.openFilter()
    }
  } else if (item.title === '心动信号') {
    // 跳转到心动信号页面
    console.log('跳转到心动信号页面')
    // 这里可以根据实际需求跳转到相应页面
    // router.push({ name: 'HeartSignalPage' })
  }
}

// 精选陪玩点击事件
const handlePlaymateClick = (playmate: any, index: number) => {
  console.log('111点击精选陪玩', playmate)

  // 使用原始的Girl结构体数据
  const originalGirl = playmate.originalGirl || playmate

  // 将原始的Girl结构体数据存储到localStorage中
  localStorage.setItem('currentPlaymateData', JSON.stringify(originalGirl))

  // 跳转到陪玩详情页面
  router.push({
    name: 'PlayDetail',
    params: { id: playmate.id }
  })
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
          background: url("@/assets/images/topbg.webp") no-repeat 100% 100%;
  background-size: 100% 100%;
  pointer-events: none;
  width: 100%;
}
</style>
