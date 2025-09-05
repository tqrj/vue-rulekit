<template>
  <div class="browse-history-page">
    <!-- 顶部区域 -->
    <header class="page-header">
      <!-- 导航栏 -->
      <TopNav @back="handleBack" @clear-history="handleClearHistory" />
    </header>
    
    <!-- 主要内容区域 -->
    <main class="page-content">
      <!-- 浏览记录列表 -->
      <div class="browse-list">
        <div v-if="loading" class="loading-container">
          <div class="skeleton-grid">
            <div v-for="i in 6" :key="i" class="skeleton-card">
              <div class="skeleton-avatar"></div>
              <div class="skeleton-content">
                <div class="skeleton-title"></div>
                <div class="skeleton-tags">
                  <div class="skeleton-tag"></div>
                  <div class="skeleton-tag"></div>
                  <div class="skeleton-tag"></div>
                  <div class="skeleton-tag"></div>
                  <div class="skeleton-tag"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div v-else-if="browseRecords.length === 0" class="empty-container">
          <van-empty description="暂无浏览记录" />
        </div>
        
        <div v-else class="records-container">
          <div 
            v-for="(record, index) in browseRecords" 
            :key="record.id" 
            class="record-item"
            @click="handleRecordClick(record, index)"
          >
            <div class="record-avatar">
              <img :src="record.media[0]" />
            </div>
            <div class="record-info">
              <div class="record-time">
                <span class="time-text">{{ formatTime(record.created_at) }}</span>
              </div>
              <div class="tags-group">
                <div class="tag age-tag female">{{ record.age }}岁</div>
                <div class="tag zodiac-tag">{{ record.bra_size }}</div>
                <div class="tag height-tag">{{ record.height }}cm</div>
                <div class="tag special-tag virgin-tag">{{ record.virgin ?'处女'  :  '非处'}}</div>
                <div class="tag special-tag condom-tag">{{ record.no_condom_after_test ? '可无套' : '戴套' }}</div>
              </div>
              <div class="record-location">
                <span class="location-text">{{ record.province }}{{ record.city ? ' · ' + record.city : '' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import TopNav from '@/components/browse/BrowseTopNav.vue'
import { getBrowseRecords, clearBrowseRecords } from '@/api/home'
import type { BrowseRecord } from '@/types/api'
import { showConfirmDialog, showToast } from 'vant'

const router = useRouter()

// 数据相关
const browseRecords = ref<BrowseRecord[]>([])
const loading = ref(false)

// 获取浏览记录
const fetchBrowseRecords = async () => {
  if (loading.value) return
  
  try {
    loading.value = true
    
    const response = await getBrowseRecords()
    
    if (response.code === 200) {
      browseRecords.value = response.data.list
    }
  } catch (error) {
    console.error('获取浏览记录失败:', error)
  } finally {
    loading.value = false
  }
}

// 点击记录项
const handleRecordClick = (record: BrowseRecord, index: number) => {
  console.log('点击浏览记录:', record, index)
  
  // 将数据存储到localStorage中（页面刷新后数据仍然保留）
  localStorage.setItem('currentPlaymateData', JSON.stringify({
    id: record.id,
    channel_name: record.channel_name,
    age: record.age,
    height: record.height,
    weight: record.weight,
    bra_size: record.bra_size,
    virgin: record.virgin,
    no_condom_after_test: record.no_condom_after_test,
    province: record.province,
    city: record.city,
    job: record.job,
    media: record.media || [],
    video: record.video || [],
    filterText: record.filterText || ''
  }))

  // 跳转到play-detail页面，只传递ID
  router.push({
    name: 'PlayDetail',
    params: {
      id: record.id
    }
  })
}

// 返回上一页
const handleBack = () => {
  history.back()
}

// 清空浏览历史
const handleClearHistory = () => {
  showConfirmDialog({
    title: '确认清空',
    message: '确定要清空所有浏览记录吗？',
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    confirmButtonColor: '#EB57C8'
  }).then(() => {
    clearBrowseRecords().then(() => {
      browseRecords.value = []
      console.log('已清空浏览记录')
    }).catch(error => {
      console.error('清空浏览记录失败:', error)
    })
  }).catch(() => {
    // 用户取消操作
    console.log('用户取消清空操作')
  })
}

// 格式化时间
const formatTime = (timestamp: string) => {
  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}`
}

// 页面加载时获取数据
onMounted(() => {
  fetchBrowseRecords()
})
</script>

<style lang="less" scoped>
.browse-history-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg,
      rgba(167, 139, 250, 0.1) 0%,
      rgba(239, 241, 254, 0.8) 50%,
      rgba(239, 241, 254, 0.6) 100%);
  overflow: hidden;
  position: relative;
}

.browse-history-page::before {
  content: '';
  position: absolute;
  top: 0;
  height: 7.36rem;
          background: url("@/assets/images/topbg.webp") no-repeat 100% 100%;
  background-size: 100% 100%;
  pointer-events: none;
  width: 100%;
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
  padding: 0 .4rem;
}

.browse-list {
  padding: .4rem 0;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  
  .loading-spinner {
    width: 2rem;
    height: 2rem;
    border: 3px solid rgba(167, 139, 250, 0.3);
    border-top: 3px solid #a78bfa;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: .5rem;
  }
  
  .loading-text {
    color: #666;
    font-size: .4rem;
  }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.empty-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 0;
}

.records-container {
  display: flex;
  flex-direction: column;
  gap: .4rem;
}

.record-item {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.8);
  border-radius: .3rem;
  box-shadow: 0 2px .21rem rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  height: 2.53rem;
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
  
  &:active {
    transform: translateY(0);
  }
}

.record-avatar {
  width: 2.5rem;
  height: 100%;
  overflow: hidden;
  margin-right: .27rem;
  flex-shrink: 0;
  border-radius: 0.3rem 0 0 0.3rem;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.record-info {
  flex: 1;
  min-width: 0;
}

.record-time {
  margin-bottom: .2rem;
  
  .time-text {
    font-size: .32rem;
    color: #666;
    font-weight: 500;
  }
}

.tags-group {
  display: flex;
  flex-wrap: wrap;
  gap: .12rem;
  font-family: 'PingFang', 'PingFang SC', sans-serif;
  margin-bottom: .2rem;
}

.tag {
  display: flex;
  align-items: center;
  padding: .04rem .08rem;
  border-radius: .08rem;
  font-size: .24rem;
  font-weight: 500;

  &.age-tag {
    border-radius: .24rem;
    padding: 0 .11rem;

    &.female {
      background: rgba(255, 105, 180, 0.2);
      color: #EB57C8;
    }
  }

  &.zodiac-tag {
    border-radius: .24rem;
    padding: 0 .11rem;
    background: #D4EEFF;
    color: #1B9FF6;
  }

  &.height-tag {
    background: #FFF8E1;
    color: #FFCC06;
    border-radius: .24rem;
    padding: 0 .11rem;
  }

  &.special-tag {
    border-radius: .24rem;
    padding: 0 .11rem;

    &.virgin-tag {
      background: #FF6B9D;
      color: white;
    }

    &.condom-tag {
      background: #FF8C42;
      color: white;
    }
  }
}

.record-location {
  margin-bottom: 0;
  
  .location-text {
    font-size: .32rem;
    color: #666;
    font-weight: 500;
  }
}

/* Skeleton styles */
.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100%, 1fr));
  gap: .4rem;
}

.skeleton-card {
  display: flex;
  align-items: center;
  background: #f0f0f0;
  border-radius: .3rem;
  overflow: hidden;
  height: 2.53rem;
  position: relative;
  animation: pulse 1.5s infinite ease-in-out;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.3) 20%, rgba(255, 255, 255, 0.6) 60%, rgba(255, 255, 255, 0) 100%);
    transform: translateX(-100%);
    animation: shimmer 2s infinite;
  }
}

.skeleton-avatar {
  width: 2.5rem;
  height: 100%;
  flex-shrink: 0;
  background-color: #e0e0e0;
  border-radius: 0.3rem 0 0 0.3rem;
}

.skeleton-content {
  flex: 1;
  min-width: 0;
  padding: 0 .2rem;
}

.skeleton-title {
  width: 80%;
  height: .4rem;
  background-color: #e0e0e0;
  border-radius: .1rem;
  margin-bottom: .1rem;
  animation: pulse 1.5s infinite ease-in-out;
}

.skeleton-tags {
  display: flex;
  flex-wrap: wrap;
  gap: .1rem;
}

.skeleton-tag {
  width: 2.5rem;
  height: .3rem;
  background-color: #e0e0e0;
  border-radius: .1rem;
  animation: pulse 1.5s infinite ease-in-out;
}

@keyframes pulse {
  0% { opacity: 0.6; }
  50% { opacity: 1; }
  100% { opacity: 0.6; }
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
</style>
