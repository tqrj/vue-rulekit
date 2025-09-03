<template>
  <div class="test-page">
    <div class="test-content">
      <h1>公告弹窗测试页面</h1>
      
             <div class="test-buttons">
         <van-button type="primary" @click="showAnnouncement = true">
           显示公告弹窗
         </van-button>
         
         <van-button type="default" @click="resetAnnouncement">
           重置公告状态
         </van-button>
         
         <van-button type="warning" @click="checkAnnouncementStatus">
           检查公告状态
         </van-button>
         
         <van-button type="success" @click="testAlwaysStrategy">
           测试总是显示策略
         </van-button>
         
                         <van-button type="info" @click="testDailyStrategy">
                  测试每日显示策略
                </van-button>
                
                <van-button type="success" @click="testOnceStrategy">
                  测试首次显示策略
                </van-button>
       </div>
      
      <div class="status-info">
        <p>当前公告状态: {{ announcementStatus }}</p>
      </div>
    </div>
    
    <!-- 公告弹窗 -->
    <AnnouncementModal
      v-model:show="showAnnouncement"
      :title="announcementTitle"
      :content="announcementContent"
      :confirm-text="announcementConfirmText"
      @confirm="handleAnnouncementConfirm"
      @close="handleAnnouncementClose"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AnnouncementModal from '@/components/common/AnnouncementModal.vue'
import { announcementUtils } from '@/utils/storage'

// 公告弹窗相关
const showAnnouncement = ref(false)
const announcementStatus = ref('未知')

const announcementTitle = ref('测试公告')
const announcementContent = ref(`
  <p><strong>🧪 这是一个测试公告</strong></p>
  <p>用于演示公告弹窗的功能和样式。</p>
  <p><strong>功能特点：</strong></p>
  <ul>
    <li>支持HTML内容渲染</li>
    <li>自动记录阅读状态</li>
    <li>响应式设计</li>
    <li>优雅的动画效果</li>
  </ul>
  <p>点击"我知道了"按钮关闭弹窗。</p>
`)
const announcementConfirmText = ref('我知道了')

// 公告弹窗处理函数
const handleAnnouncementConfirm = () => {
  console.log('用户确认公告')
  announcementUtils.markAnnouncementAsRead()
  // 如果使用每日策略，标记为今日已读
  announcementUtils.markDailyAnnouncementAsRead()
  updateAnnouncementStatus()
}

const handleAnnouncementClose = () => {
  console.log('用户关闭公告')
  announcementUtils.markAnnouncementAsRead()
  // 如果使用每日策略，标记为今日已读
  announcementUtils.markDailyAnnouncementAsRead()
  updateAnnouncementStatus()
}

// 重置公告状态
const resetAnnouncement = () => {
  announcementUtils.resetAnnouncementRead()
  updateAnnouncementStatus()
  console.log('公告状态已重置')
}

// 检查公告状态
const checkAnnouncementStatus = () => {
  updateAnnouncementStatus()
  console.log('当前公告状态:', announcementStatus.value)
}

// 测试总是显示策略
const testAlwaysStrategy = () => {
  const shouldShow = announcementUtils.shouldShowAnnouncement('always')
  console.log('总是显示策略结果:', shouldShow)
  if (shouldShow) {
    showAnnouncement.value = true
  }
}

// 测试每日显示策略
const testDailyStrategy = () => {
  const shouldShow = announcementUtils.shouldShowAnnouncement('daily')
  console.log('每日显示策略结果:', shouldShow)
  if (shouldShow) {
    showAnnouncement.value = true
  }
}

// 测试首次显示策略
const testOnceStrategy = () => {
  const shouldShow = announcementUtils.shouldShowAnnouncement('once')
  console.log('首次显示策略结果:', shouldShow)
  if (shouldShow) {
    showAnnouncement.value = true
  }
}

// 更新公告状态显示
const updateAnnouncementStatus = () => {
  const hasRead = announcementUtils.isAnnouncementRead()
  announcementStatus.value = hasRead ? '已阅读' : '未阅读'
}

// 页面初始化
onMounted(() => {
  updateAnnouncementStatus()
  // 检查是否应该显示公告（使用once策略）
  const shouldShow = announcementUtils.shouldShowAnnouncement('once')
  if (shouldShow) {
    setTimeout(() => {
      showAnnouncement.value = true
    }, 500)
  }
})
</script>

<style lang="less" scoped>
.test-page {
  min-height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.test-content {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  max-width: 500px;
  width: 100%;
}

h1 {
  font-family: 'PingFang', 'PingFang SC', sans-serif;
  color: #333;
  margin-bottom: 30px;
  font-size: 24px;
}

.test-buttons {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 30px;
}

.status-info {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 16px;
  
  p {
    margin: 0;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    color: #666;
    font-size: 14px;
  }
}

// 响应式设计
@media (max-width: 768px) {
  .test-content {
    padding: 30px 20px;
  }
  
  h1 {
    font-size: 20px;
  }
}
</style>
